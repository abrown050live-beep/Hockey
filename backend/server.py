from fastapi import FastAPI, APIRouter, HTTPException, Request, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
import bcrypt
from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionResponse, CheckoutStatusResponse, CheckoutSessionRequest

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(
    mongo_url,
    serverSelectionTimeoutMS=5000,
    connectTimeoutMS=10000,
    socketTimeoutMS=10000,
    retryWrites=True,
    w='majority'
)
db = client[os.environ['DB_NAME']]

# Stripe
stripe_api_key = os.environ.get('STRIPE_API_KEY', '')

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# Models
class ChildInfo(BaseModel):
    name: str
    surname: str
    age: int
    id_number: str
    medical_info: str
    preferred_position: str
    school: str

class RegistrationCreate(BaseModel):
    parent_name: str
    parent_surname: str
    parent_email: EmailStr
    parent_phone: str
    child: ChildInfo

class Registration(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    parent_name: str
    parent_surname: str
    parent_email: str
    parent_phone: str
    child: ChildInfo
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    payment_status: str = "pending"

class Program(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    price: float
    duration: str
    type: str  # monthly or yearly
    features: List[str]

class ProgramCreate(BaseModel):
    title: str
    description: str
    price: float
    duration: str
    type: str
    features: List[str]

class GalleryPhoto(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    url: str
    caption: Optional[str] = None
    uploaded_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class GalleryPhotoCreate(BaseModel):
    url: str
    caption: Optional[str] = None

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminResponse(BaseModel):
    token: str
    username: str

class PaymentTransaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    amount: float
    currency: str
    payment_status: str
    status: str
    metadata: Dict[str, str]
    registration_id: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class CheckoutRequest(BaseModel):
    registration_id: str
    package_type: str
    origin_url: str

class AttendanceRecord(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    registration_id: str
    child_name: str
    date: str
    status: str  # present, absent, late
    notes: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

class AttendanceCreate(BaseModel):
    registration_id: str
    child_name: str
    date: str
    status: str
    notes: Optional[str] = None

class AttendanceStats(BaseModel):
    registration_id: str
    child_name: str
    total_sessions: int
    present: int
    absent: int
    late: int
    attendance_rate: float

# Fixed packages
PACKAGES = {
    "group": 500.00,
    "one_on_one": 700.00
}

# Routes
@api_router.get("/")
async def root():
    return {"message": "Hockey Academy API"}

@api_router.get("/health")
async def health_check():
    try:
        # Test MongoDB connection
        await client.admin.command('ping')
        return {
            "status": "healthy",
            "database": "connected",
            "message": "All systems operational"
        }
    except Exception as e:
        return {
            "status": "degraded",
            "database": "disconnected",
            "message": str(e)
        }

# Registration endpoints
@api_router.post("/registrations", response_model=Registration)
async def create_registration(registration: RegistrationCreate):
    reg_dict = registration.model_dump()
    reg_obj = Registration(**reg_dict)
    doc = reg_obj.model_dump()
    await db.registrations.insert_one(doc)
    return reg_obj

@api_router.get("/registrations", response_model=List[Registration])
async def get_registrations():
    registrations = await db.registrations.find({}, {"_id": 0}).to_list(1000)
    return registrations

@api_router.get("/registrations/{registration_id}", response_model=Registration)
async def get_registration(registration_id: str):
    registration = await db.registrations.find_one({"id": registration_id}, {"_id": 0})
    if not registration:
        raise HTTPException(404, "Registration not found")
    return registration

# Programs endpoints
@api_router.get("/programs", response_model=List[Program])
async def get_programs():
    programs = await db.programs.find({}, {"_id": 0}).to_list(1000)
    if not programs:
        # Create default programs if none exist
        default_programs = [
            {
                "id": str(uuid.uuid4()),
                "title": "Group Training Program",
                "description": "Group training sessions perfect for team development and social learning. Train alongside other aspiring players in a motivating environment.",
                "price": 500.00,
                "duration": "1 Month",
                "type": "group",
                "features": [
                    "2 Training sessions per week",
                    "Professional coaching staff led by Coach Fafa",
                    "Access to academy facilities",
                    "Progress tracking and reports",
                    "Tournament participation opportunities",
                    "Individual skill assessments",
                    "Group dynamics and teamwork focus",
                    "Training times: TBA"
                ]
            },
            {
                "id": str(uuid.uuid4()),
                "title": "One-on-One Training Program",
                "description": "Personalized individual training for focused skill development. Get dedicated attention from Coach Fafa to accelerate your progress.",
                "price": 700.00,
                "duration": "1 Month",
                "type": "one_on_one",
                "features": [
                    "2 Private training sessions per week",
                    "Personal coaching from Coach Fafa",
                    "Customized training plans",
                    "Detailed progress tracking and feedback",
                    "Accelerated skill development",
                    "Training times: TBA"
                ]
            }
        ]
        await db.programs.insert_many(default_programs)
        programs = default_programs
    return programs

@api_router.post("/programs", response_model=Program)
async def create_program(program: ProgramCreate, authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Unauthorized")
    
    prog_dict = program.model_dump()
    prog_obj = Program(**prog_dict)
    doc = prog_obj.model_dump()
    await db.programs.insert_one(doc)
    return prog_obj

# Gallery endpoints
@api_router.get("/gallery", response_model=List[GalleryPhoto])
async def get_gallery():
    photos = await db.gallery.find({}, {"_id": 0}).sort("uploaded_at", -1).to_list(1000)
    return photos

@api_router.post("/gallery", response_model=GalleryPhoto)
async def create_gallery_photo(photo: GalleryPhotoCreate, authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Unauthorized")
    
    photo_dict = photo.model_dump()
    photo_obj = GalleryPhoto(**photo_dict)
    doc = photo_obj.model_dump()
    await db.gallery.insert_one(doc)
    return photo_obj

@api_router.delete("/gallery/{photo_id}")
async def delete_gallery_photo(photo_id: str, authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Unauthorized")
    
    result = await db.gallery.delete_one({"id": photo_id})
    if result.deleted_count == 0:
        raise HTTPException(404, "Photo not found")
    return {"message": "Photo deleted"}

# Admin endpoints
@api_router.post("/admin/login", response_model=AdminResponse)
async def admin_login(login: AdminLogin):
    # Check if admin exists
    admin = await db.admins.find_one({"username": login.username}, {"_id": 0})
    
    if not admin:
        # Create default admin if none exists (username: admin, password: admin123)
        if login.username == "admin" and login.password == "admin123":
            hashed = bcrypt.hashpw("admin123".encode('utf-8'), bcrypt.gensalt())
            admin_doc = {
                "id": str(uuid.uuid4()),
                "username": "admin",
                "password": hashed.decode('utf-8'),
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            await db.admins.insert_one(admin_doc)
            token = str(uuid.uuid4())
            return AdminResponse(token=token, username="admin")
        else:
            raise HTTPException(401, "Invalid credentials")
    
    # Verify password
    if not bcrypt.checkpw(login.password.encode('utf-8'), admin["password"].encode('utf-8')):
        raise HTTPException(401, "Invalid credentials")
    
    token = str(uuid.uuid4())
    return AdminResponse(token=token, username=admin["username"])

# Payment endpoints
@api_router.post("/payments/checkout/session", response_model=CheckoutSessionResponse)
async def create_checkout_session(request: CheckoutRequest):
    # Validate package
    if request.package_type not in PACKAGES:
        raise HTTPException(400, "Invalid package type")
    
    # Get amount from server-side definition
    amount = PACKAGES[request.package_type]
    
    # Build URLs from provided origin
    success_url = f"{request.origin_url}/payment/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{request.origin_url}/payment"
    
    # Initialize Stripe checkout
    webhook_url = f"{request.origin_url}/api/webhook/stripe"
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url=webhook_url)
    
    # Create checkout session
    checkout_request = CheckoutSessionRequest(
        amount=amount,
        currency="usd",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "registration_id": request.registration_id,
            "package_type": request.package_type
        }
    )
    
    session = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Create payment transaction record
    transaction = PaymentTransaction(
        session_id=session.session_id,
        amount=amount,
        currency="usd",
        payment_status="pending",
        status="initiated",
        metadata={
            "registration_id": request.registration_id,
            "package_type": request.package_type
        },
        registration_id=request.registration_id
    )
    
    await db.payment_transactions.insert_one(transaction.model_dump())
    
    return session

@api_router.get("/payments/checkout/status/{session_id}", response_model=CheckoutStatusResponse)
async def get_checkout_status(session_id: str):
    # Initialize Stripe checkout
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url="")
    
    # Get status from Stripe
    status = await stripe_checkout.get_checkout_status(session_id)
    
    # Check if transaction already processed
    transaction = await db.payment_transactions.find_one({"session_id": session_id}, {"_id": 0})
    
    if transaction and transaction["payment_status"] != status.payment_status:
        # Update transaction
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": {
                "payment_status": status.payment_status,
                "status": status.status
            }}
        )
        
        # Update registration if payment successful
        if status.payment_status == "paid" and transaction.get("registration_id"):
            await db.registrations.update_one(
                {"id": transaction["registration_id"]},
                {"$set": {"payment_status": "paid"}}
            )
    
    return status

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    body = await request.body()
    signature = request.headers.get("Stripe-Signature")
    
    stripe_checkout = StripeCheckout(api_key=stripe_api_key, webhook_url="")
    
    try:
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        # Update transaction based on webhook
        if webhook_response.payment_status:
            await db.payment_transactions.update_one(
                {"session_id": webhook_response.session_id},
                {"$set": {
                    "payment_status": webhook_response.payment_status,
                    "status": webhook_response.event_type
                }}
            )
            
            # Update registration if payment successful
            if webhook_response.payment_status == "paid":
                transaction = await db.payment_transactions.find_one(
                    {"session_id": webhook_response.session_id},
                    {"_id": 0}
                )
                if transaction and transaction.get("registration_id"):
                    await db.registrations.update_one(
                        {"id": transaction["registration_id"]},
                        {"$set": {"payment_status": "paid"}}
                    )
        
        return {"status": "success"}
    except Exception as e:
        logging.error(f"Webhook error: {str(e)}")
        raise HTTPException(400, str(e))

# Attendance endpoints
@api_router.post("/attendance", response_model=AttendanceRecord)
async def create_attendance(attendance: AttendanceCreate, authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Unauthorized")
    
    att_dict = attendance.model_dump()
    att_obj = AttendanceRecord(**att_dict)
    doc = att_obj.model_dump()
    await db.attendance.insert_one(doc)
    return att_obj

@api_router.get("/attendance/{registration_id}", response_model=List[AttendanceRecord])
async def get_attendance(registration_id: str):
    records = await db.attendance.find(
        {"registration_id": registration_id},
        {"_id": 0}
    ).sort("date", -1).to_list(1000)
    return records

@api_router.get("/attendance/stats/{registration_id}", response_model=AttendanceStats)
async def get_attendance_stats(registration_id: str):
    records = await db.attendance.find(
        {"registration_id": registration_id},
        {"_id": 0}
    ).to_list(1000)
    
    if not records:
        registration = await db.registrations.find_one({"id": registration_id}, {"_id": 0})
        if not registration:
            raise HTTPException(404, "Registration not found")
        
        return AttendanceStats(
            registration_id=registration_id,
            child_name=f"{registration['child']['name']} {registration['child']['surname']}",
            total_sessions=0,
            present=0,
            absent=0,
            late=0,
            attendance_rate=0.0
        )
    
    total = len(records)
    present = len([r for r in records if r["status"] == "present"])
    absent = len([r for r in records if r["status"] == "absent"])
    late = len([r for r in records if r["status"] == "late"])
    
    attendance_rate = (present / total * 100) if total > 0 else 0.0
    
    return AttendanceStats(
        registration_id=registration_id,
        child_name=records[0]["child_name"],
        total_sessions=total,
        present=present,
        absent=absent,
        late=late,
        attendance_rate=round(attendance_rate, 2)
    )

@api_router.delete("/attendance/{attendance_id}")
async def delete_attendance(attendance_id: str, authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "Unauthorized")
    
    result = await db.attendance.delete_one({"id": attendance_id})
    if result.deleted_count == 0:
        raise HTTPException(404, "Attendance record not found")
    return {"message": "Attendance record deleted"}

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db_client():
    try:
        # Test MongoDB connection
        await client.admin.command('ping')
        logger.info("Successfully connected to MongoDB")
    except Exception as e:
        logger.error(f"Failed to connect to MongoDB: {str(e)}")
        # Don't raise - let the app start anyway
        # The connection might work later or after retry

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()