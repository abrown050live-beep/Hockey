import { Link } from "react-router-dom";

const AdminTutorial = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0A1128] text-white py-20" data-testid="tutorial-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-anton uppercase tracking-wide mb-4">
            Admin Panel Tutorial
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Complete step-by-step guide to managing your hockey academy
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Quick Access */}
          <div className="bg-[#00E055] text-[#0A1128] p-6 mb-8 border-2 border-black">
            <h2 className="text-2xl font-anton uppercase mb-4">Quick Access</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-medium mb-2">Admin Login:</p>
                <p className="text-sm">Username: <strong>admin</strong></p>
                <p className="text-sm">Password: <strong>admin123</strong></p>
              </div>
              <div>
                <p className="font-medium mb-2">Login URL:</p>
                <p className="text-sm break-all">www.thha.co.za/admin/login</p>
              </div>
            </div>
          </div>

          {/* Section 1: Getting Started */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                1
              </div>
              <h2 className="text-3xl font-anton uppercase">Getting Started</h2>
            </div>

            <div className="space-y-6 ml-20">
              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Step 1: Open Your Browser</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Open Chrome, Safari, or any web browser on your phone or computer</li>
                  <li>• Type: <strong>www.thha.co.za/admin/login</strong></li>
                  <li>• Or click the admin link if you have it saved</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Step 2: Login</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Username: Type <strong>admin</strong></li>
                  <li>• Password: Type <strong>admin123</strong></li>
                  <li>• Click the green "LOGIN" button</li>
                  <li>• You'll be taken to your dashboard</li>
                </ul>
                <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-400">
                  <p className="text-sm text-yellow-800">
                    <strong>💡 Tip:</strong> Save this login page to your bookmarks for quick access!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Dashboard Overview */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                2
              </div>
              <h2 className="text-3xl font-anton uppercase">Dashboard Overview</h2>
            </div>

            <div className="space-y-6 ml-20">
              <p className="text-gray-700">After logging in, you'll see your dashboard with 3 main sections:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 border-2 border-gray-200">
                  <h4 className="font-anton uppercase text-lg mb-2 text-[#00E055]">Registrations Tab</h4>
                  <p className="text-sm text-gray-600">View all students who have registered</p>
                </div>
                <div className="p-4 bg-gray-50 border-2 border-gray-200">
                  <h4 className="font-anton uppercase text-lg mb-2 text-[#00E055]">Gallery Tab</h4>
                  <p className="text-sm text-gray-600">Upload and manage photos</p>
                </div>
                <div className="p-4 bg-gray-50 border-2 border-gray-200">
                  <h4 className="font-anton uppercase text-lg mb-2 text-[#00E055]">Attendance Button</h4>
                  <p className="text-sm text-gray-600">Track student attendance</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Viewing Registrations */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                3
              </div>
              <h2 className="text-3xl font-anton uppercase">Viewing Registrations</h2>
            </div>

            <div className="space-y-6 ml-20">
              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">What You'll See:</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• <strong>Parent Information:</strong> Name, surname, email, phone number</li>
                  <li>• <strong>Child Information:</strong> Name, surname, age, ID number, medical info</li>
                  <li>• <strong>Payment Status:</strong> Green badge = Paid, Grey badge = Pending</li>
                  <li>• <strong>Registration Date:</strong> When they signed up</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">How to Use:</h3>
                <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                  <li>Click on "Registrations" tab at the top</li>
                  <li>Scroll through all registered students</li>
                  <li>Check payment status for each student</li>
                  <li>Contact parents via phone/email if payment is pending</li>
                </ol>
              </div>

              <div className="p-4 bg-blue-50 border-l-4 border-blue-400">
                <p className="text-sm text-blue-800">
                  <strong>📞 Follow Up:</strong> If a parent shows "Pending", call or WhatsApp them at 076 671 3244 to remind them about payment.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Managing Photo Gallery */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                4
              </div>
              <h2 className="text-3xl font-anton uppercase">Managing Photo Gallery</h2>
            </div>

            <div className="space-y-6 ml-20">
              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Adding Photos:</h3>
                <ol className="space-y-3 text-gray-700 list-decimal list-inside">
                  <li>Click on "Gallery" tab at the top</li>
                  <li>Find the "Add New Photo" section</li>
                  <li>You need a photo URL (link to an online photo):
                    <ul className="ml-8 mt-2 space-y-1 list-disc">
                      <li>Upload photo to Google Drive or Dropbox</li>
                      <li>Get the shareable link</li>
                      <li>Or use photo hosting sites like Imgur</li>
                    </ul>
                  </li>
                  <li>Paste the photo URL in the "Photo URL" field</li>
                  <li>Add a caption (optional) - like "Training Session - January 2025"</li>
                  <li>Click "ADD PHOTO" button</li>
                  <li>Photo appears instantly on the website gallery!</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Deleting Photos:</h3>
                <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                  <li>Scroll down to "Current Photos" section</li>
                  <li>Find the photo you want to remove</li>
                  <li>Click the red "DELETE" button under the photo</li>
                  <li>Confirm deletion</li>
                  <li>Photo is removed immediately</li>
                </ol>
              </div>

              <div className="p-4 bg-green-50 border-l-4 border-green-400">
                <p className="text-sm text-green-800">
                  <strong>📸 Best Practice:</strong> Upload action photos from training, tournaments, and team events. Parents love seeing their kids in action!
                </p>
              </div>
            </div>
          </div>

          {/* Section 5: Tracking Attendance */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                5
              </div>
              <h2 className="text-3xl font-anton uppercase">Tracking Attendance</h2>
            </div>

            <div className="space-y-6 ml-20">
              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Accessing Attendance:</h3>
                <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                  <li>From dashboard, click the green "ATTENDANCE" button at the top</li>
                  <li>You'll see a list of students with paid registrations on the left</li>
                  <li>Click on any student's name to view their attendance</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Recording Daily Attendance:</h3>
                <ol className="space-y-3 text-gray-700 list-decimal list-inside">
                  <li>Select a student from the left panel</li>
                  <li>Click "+ ADD RECORD" button</li>
                  <li>Fill in the form:
                    <ul className="ml-8 mt-2 space-y-1 list-disc">
                      <li><strong>Date:</strong> Select today's date (or session date)</li>
                      <li><strong>Status:</strong> Choose Present, Absent, or Late</li>
                      <li><strong>Notes:</strong> Optional (e.g., "injured", "sick", "excused")</li>
                    </ul>
                  </li>
                  <li>Click "RECORD ATTENDANCE"</li>
                  <li>The record is saved immediately!</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Viewing Statistics:</h3>
                <p className="text-gray-700 mb-3">For each student, you can see:</p>
                <ul className="space-y-2 text-gray-700 list-disc list-inside ml-4">
                  <li><strong>Total Sessions:</strong> How many times they've been tracked</li>
                  <li><strong>Present:</strong> Number of times present (green)</li>
                  <li><strong>Absent:</strong> Number of times absent (red)</li>
                  <li><strong>Late:</strong> Number of times late (yellow)</li>
                  <li><strong>Attendance Rate:</strong> Percentage showing overall attendance</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-medium mb-3 text-[#00E055]">Deleting Wrong Records:</h3>
                <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                  <li>Find the incorrect attendance record in the list</li>
                  <li>Click "Delete" next to that record</li>
                  <li>Confirm deletion</li>
                  <li>Statistics update automatically</li>
                </ol>
              </div>

              <div className="p-4 bg-purple-50 border-l-4 border-purple-400">
                <p className="text-sm text-purple-800">
                  <strong>💡 Daily Routine:</strong> After each training session, mark attendance for all students. This helps track participation and identify students who need follow-up.
                </p>
              </div>
            </div>
          </div>

          {/* Section 6: Common Tasks */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                6
              </div>
              <h2 className="text-3xl font-anton uppercase">Common Daily Tasks</h2>
            </div>

            <div className="space-y-6 ml-20">
              <div className="border-l-4 border-[#00E055] pl-4">
                <h3 className="text-lg font-medium mb-2">Monday Morning Routine:</h3>
                <ol className="space-y-1 text-gray-700 text-sm list-decimal list-inside">
                  <li>Login to admin panel</li>
                  <li>Check "Registrations" for new signups over the weekend</li>
                  <li>Contact new parents to welcome them</li>
                  <li>Check payment status - follow up on pending payments</li>
                </ol>
              </div>

              <div className="border-l-4 border-[#00E055] pl-4">
                <h3 className="text-lg font-medium mb-2">After Training Session:</h3>
                <ol className="space-y-1 text-gray-700 text-sm list-decimal list-inside">
                  <li>Click "Attendance" button</li>
                  <li>Go through each student and mark attendance</li>
                  <li>Add notes for any absent or late students</li>
                  <li>Take team photos during cool-down</li>
                  <li>Upload best photos to Gallery</li>
                </ol>
              </div>

              <div className="border-l-4 border-[#00E055] pl-4">
                <h3 className="text-lg font-medium mb-2">Weekly Review:</h3>
                <ol className="space-y-1 text-gray-700 text-sm list-decimal list-inside">
                  <li>Check attendance statistics for each student</li>
                  <li>Identify students with low attendance (below 70%)</li>
                  <li>WhatsApp parents of students with attendance concerns</li>
                  <li>Update gallery with weekly highlights</li>
                </ol>
              </div>

              <div className="border-l-4 border-[#00E055] pl-4">
                <h3 className="text-lg font-medium mb-2">Month-End:</h3>
                <ol className="space-y-1 text-gray-700 text-sm list-decimal list-inside">
                  <li>Review all payment statuses</li>
                  <li>Send payment reminders for next month</li>
                  <li>Check overall attendance rates</li>
                  <li>Plan improvements based on data</li>
                </ol>
              </div>
            </div>
          </div>

          {/* Section 7: Troubleshooting */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                7
              </div>
              <h2 className="text-3xl font-anton uppercase">Troubleshooting</h2>
            </div>

            <div className="space-y-4 ml-20">
              <div className="p-4 bg-red-50 border border-red-200">
                <h3 className="font-medium text-red-800 mb-2">❌ Problem: Can't login</h3>
                <p className="text-sm text-red-700">
                  <strong>Solution:</strong> Make sure you're typing exactly:<br/>
                  Username: admin (all lowercase)<br/>
                  Password: admin123 (all lowercase)<br/>
                  Try refreshing the page and login again.
                </p>
              </div>

              <div className="p-4 bg-red-50 border border-red-200">
                <h3 className="font-medium text-red-800 mb-2">❌ Problem: Photo won't upload</h3>
                <p className="text-sm text-red-700">
                  <strong>Solution:</strong> Make sure you're using a direct link to an image file (ends in .jpg, .png, .jpeg). Links from Google Drive need to be converted to direct links. Try using Imgur.com instead.
                </p>
              </div>

              <div className="p-4 bg-red-50 border border-red-200">
                <h3 className="font-medium text-red-800 mb-2">❌ Problem: Student not showing in attendance</h3>
                <p className="text-sm text-red-700">
                  <strong>Solution:</strong> Only students with "Paid" status appear in attendance. Check the Registrations tab - if the student shows "Pending", they won't appear until payment is confirmed.
                </p>
              </div>

              <div className="p-4 bg-red-50 border border-red-200">
                <h3 className="font-medium text-red-800 mb-2">❌ Problem: Accidentally deleted something</h3>
                <p className="text-sm text-red-700">
                  <strong>Solution:</strong> Contact your website support. Deleted attendance records and photos cannot be recovered, so be careful when clicking delete!
                </p>
              </div>
            </div>
          </div>

          {/* Section 8: Logout */}
          <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] mb-8">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-[#00E055] text-[#0A1128] font-anton text-3xl flex items-center justify-center mr-4">
                8
              </div>
              <h2 className="text-3xl font-anton uppercase">Logging Out Safely</h2>
            </div>

            <div className="space-y-4 ml-20">
              <p className="text-gray-700">Always logout when you're done, especially on shared devices:</p>
              <ol className="space-y-2 text-gray-700 list-decimal list-inside">
                <li>Click the "LOGOUT" button at the top-right of the dashboard</li>
                <li>You'll be redirected to the login page</li>
                <li>Close your browser for extra security</li>
              </ol>
              
              <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 mt-4">
                <p className="text-sm text-yellow-800">
                  <strong>⚠️ Important:</strong> If you're using a public computer or shared device, ALWAYS logout and close the browser when done!
                </p>
              </div>
            </div>
          </div>

          {/* Quick Reference Card */}
          <div className="bg-[#0A1128] text-white border-2 border-black p-8">
            <h2 className="text-2xl font-anton uppercase mb-6 text-[#00E055]">Quick Reference Card</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-anton uppercase mb-3 text-[#00E055]">Login Details</h3>
                <p>URL: www.thha.co.za/admin/login</p>
                <p>Username: admin</p>
                <p>Password: admin123</p>
              </div>
              <div>
                <h3 className="font-anton uppercase mb-3 text-[#00E055]">Support Contact</h3>
                <p>Coach Fafa: 076 671 3244</p>
                <p>Email: s.mashiane98@gmail.com</p>
              </div>
              <div>
                <h3 className="font-anton uppercase mb-3 text-[#00E055]">Daily Checklist</h3>
                <p>✓ Check new registrations</p>
                <p>✓ Mark attendance after training</p>
                <p>✓ Upload photos from sessions</p>
                <p>✓ Follow up on pending payments</p>
              </div>
              <div>
                <h3 className="font-anton uppercase mb-3 text-[#00E055]">Remember</h3>
                <p>• Only paid students show in attendance</p>
                <p>• Always add captions to photos</p>
                <p>• Logout when done</p>
                <p>• Contact support if stuck</p>
              </div>
            </div>
          </div>

          {/* Back to Dashboard */}
          <div className="mt-8 text-center">
            <Link
              to="/admin/dashboard"
              className="inline-block bg-[#00E055] text-[#0A1128] font-anton uppercase px-8 py-4 hover:bg-[#00c24a] transition-colors shadow-[4px_4px_0px_0px_#0A1128]"
            >
              Go to Admin Dashboard
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
};

export default AdminTutorial;
