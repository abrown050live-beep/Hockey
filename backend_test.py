import requests
import sys
import json
from datetime import datetime

class HockeyAcademyAPITester:
    def __init__(self, base_url="https://hockey-training-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.admin_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {name}")
        if details:
            print(f"    Details: {details}")

    def test_api_root(self):
        """Test API root endpoint"""
        try:
            response = requests.get(f"{self.api_url}/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                details += f", Response: {response.json()}"
            self.log_test("API Root", success, details)
            return success
        except Exception as e:
            self.log_test("API Root", False, f"Error: {str(e)}")
            return False

    def test_programs_endpoint(self):
        """Test programs endpoint"""
        try:
            response = requests.get(f"{self.api_url}/programs", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                programs = response.json()
                details += f", Programs count: {len(programs)}"
                # Check if default programs exist
                monthly = any(p.get('type') == 'monthly' for p in programs)
                yearly = any(p.get('type') == 'yearly' for p in programs)
                details += f", Has monthly: {monthly}, Has yearly: {yearly}"
            self.log_test("Programs Endpoint", success, details)
            return success, response.json() if success else []
        except Exception as e:
            self.log_test("Programs Endpoint", False, f"Error: {str(e)}")
            return False, []

    def test_registration_create(self):
        """Test registration creation"""
        try:
            test_data = {
                "parent_name": "John",
                "parent_surname": "Smith",
                "parent_email": "john.smith@test.com",
                "parent_phone": "0761234567",
                "child": {
                    "name": "Michael",
                    "surname": "Smith",
                    "age": 12,
                    "id_number": "1234567890123",
                    "medical_info": "No known allergies",
                    "preferred_position": "Goalkeeper",
                    "school": "Piet Retief High School"
                }
            }
            
            response = requests.post(f"{self.api_url}/registrations", json=test_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            registration_id = None
            if success:
                reg_data = response.json()
                registration_id = reg_data.get('id')
                details += f", Registration ID: {registration_id}"
            
            self.log_test("Registration Create", success, details)
            return success, registration_id
        except Exception as e:
            self.log_test("Registration Create", False, f"Error: {str(e)}")
            return False, None

    def test_registration_get(self, registration_id):
        """Test getting a specific registration"""
        if not registration_id:
            self.log_test("Registration Get", False, "No registration ID provided")
            return False
            
        try:
            response = requests.get(f"{self.api_url}/registrations/{registration_id}", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                reg_data = response.json()
                details += f", Parent: {reg_data.get('parent_name')} {reg_data.get('parent_surname')}"
            self.log_test("Registration Get", success, details)
            return success
        except Exception as e:
            self.log_test("Registration Get", False, f"Error: {str(e)}")
            return False

    def test_registrations_list(self):
        """Test listing all registrations"""
        try:
            response = requests.get(f"{self.api_url}/registrations", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                registrations = response.json()
                details += f", Count: {len(registrations)}"
            self.log_test("Registrations List", success, details)
            return success
        except Exception as e:
            self.log_test("Registrations List", False, f"Error: {str(e)}")
            return False

    def test_admin_login(self):
        """Test admin login with default credentials"""
        try:
            login_data = {
                "username": "admin",
                "password": "admin123"
            }
            
            response = requests.post(f"{self.api_url}/admin/login", json=login_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                admin_data = response.json()
                self.admin_token = admin_data.get('token')
                details += f", Token received: {bool(self.admin_token)}"
            
            self.log_test("Admin Login", success, details)
            return success
        except Exception as e:
            self.log_test("Admin Login", False, f"Error: {str(e)}")
            return False

    def test_gallery_get(self):
        """Test gallery endpoint"""
        try:
            response = requests.get(f"{self.api_url}/gallery", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                photos = response.json()
                details += f", Photos count: {len(photos)}"
            self.log_test("Gallery Get", success, details)
            return success, response.json() if success else []
        except Exception as e:
            self.log_test("Gallery Get", False, f"Error: {str(e)}")
            return False, []

    def test_gallery_add_photo(self):
        """Test adding a photo to gallery (requires admin token)"""
        if not self.admin_token:
            self.log_test("Gallery Add Photo", False, "No admin token available")
            return False
            
        try:
            photo_data = {
                "url": "https://images.pexels.com/photos/3698146/pexels-photo-3698146.jpeg",
                "caption": "Test photo from automated testing"
            }
            
            headers = {"Authorization": f"Bearer {self.admin_token}"}
            response = requests.post(f"{self.api_url}/gallery", json=photo_data, headers=headers, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            photo_id = None
            if success:
                photo_response = response.json()
                photo_id = photo_response.get('id')
                details += f", Photo ID: {photo_id}"
            
            self.log_test("Gallery Add Photo", success, details)
            return success, photo_id
        except Exception as e:
            self.log_test("Gallery Add Photo", False, f"Error: {str(e)}")
            return False, None

    def test_gallery_delete_photo(self, photo_id):
        """Test deleting a photo from gallery"""
        if not self.admin_token or not photo_id:
            self.log_test("Gallery Delete Photo", False, "No admin token or photo ID")
            return False
            
        try:
            headers = {"Authorization": f"Bearer {self.admin_token}"}
            response = requests.delete(f"{self.api_url}/gallery/{photo_id}", headers=headers, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            self.log_test("Gallery Delete Photo", success, details)
            return success
        except Exception as e:
            self.log_test("Gallery Delete Photo", False, f"Error: {str(e)}")
            return False

    def test_payment_checkout_session(self, registration_id):
        """Test payment checkout session creation"""
        if not registration_id:
            self.log_test("Payment Checkout Session", False, "No registration ID provided")
            return False
            
        try:
            payment_data = {
                "registration_id": registration_id,
                "package_type": "monthly",
                "origin_url": self.base_url
            }
            
            response = requests.post(f"{self.api_url}/payments/checkout/session", json=payment_data, timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            session_id = None
            if success:
                checkout_data = response.json()
                session_id = checkout_data.get('session_id')
                details += f", Session ID: {session_id}"
            
            self.log_test("Payment Checkout Session", success, details)
            return success, session_id
        except Exception as e:
            self.log_test("Payment Checkout Session", False, f"Error: {str(e)}")
            return False, None

    def test_payment_status(self, session_id):
        """Test payment status check"""
        if not session_id:
            self.log_test("Payment Status Check", False, "No session ID provided")
            return False
            
        try:
            response = requests.get(f"{self.api_url}/payments/checkout/status/{session_id}", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                status_data = response.json()
                details += f", Payment status: {status_data.get('payment_status')}"
            
            self.log_test("Payment Status Check", success, details)
            return success
        except Exception as e:
            self.log_test("Payment Status Check", False, f"Error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🏑 Starting Hockey Academy API Tests...")
        print(f"Testing against: {self.base_url}")
        print("=" * 50)
        
        # Test basic API connectivity
        if not self.test_api_root():
            print("❌ API root failed - stopping tests")
            return self.get_summary()
        
        # Test programs
        programs_success, programs = self.test_programs_endpoint()
        
        # Test registration flow
        reg_success, registration_id = self.test_registration_create()
        if reg_success:
            self.test_registration_get(registration_id)
        
        self.test_registrations_list()
        
        # Test admin functionality
        admin_success = self.test_admin_login()
        
        # Test gallery
        gallery_success, photos = self.test_gallery_get()
        
        if admin_success:
            # Test gallery management
            photo_success, photo_id = self.test_gallery_add_photo()
            if photo_success:
                self.test_gallery_delete_photo(photo_id)
        
        # Test payment flow
        if reg_success:
            payment_success, session_id = self.test_payment_checkout_session(registration_id)
            if payment_success:
                self.test_payment_status(session_id)
        
        return self.get_summary()

    def get_summary(self):
        """Get test summary"""
        print("\n" + "=" * 50)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
        else:
            print("⚠️  Some tests failed. Check details above.")
            
        return {
            "total_tests": self.tests_run,
            "passed_tests": self.tests_passed,
            "success_rate": (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0,
            "results": self.test_results
        }

def main():
    tester = HockeyAcademyAPITester()
    summary = tester.run_all_tests()
    
    # Save results to file
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump(summary, f, indent=2)
    
    return 0 if summary["passed_tests"] == summary["total_tests"] else 1

if __name__ == "__main__":
    sys.exit(main())