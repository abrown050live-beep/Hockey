const InstallGuide = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-[#0A1128] text-white py-20" data-testid="install-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-anton uppercase tracking-wide mb-4">
            Add to Home Screen
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Access the academy quickly by adding our website to your phone's home screen
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#00E055] text-[#0A1128] p-6 mb-8 border-2 border-black">
            <h2 className="text-xl font-anton uppercase mb-2">Why Add to Home Screen?</h2>
            <ul className="space-y-2">
              <li>✓ Quick access with just one tap</li>
              <li>✓ Works like a regular app on your phone</li>
              <li>✓ No need to remember the website address</li>
              <li>✓ Gets its own icon on your home screen</li>
            </ul>
          </div>

          <div className="space-y-8">
            {/* Android Instructions */}
            <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
              <h2 className="text-2xl font-anton uppercase mb-6 text-[#00E055]">
                For Android (Chrome)
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Open the Website</h3>
                    <p className="text-gray-600">
                      Open Chrome browser and visit the hockey academy website
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Tap the Menu (⋮)</h3>
                    <p className="text-gray-600">
                      Tap the three dots in the top-right corner of Chrome
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Select "Add to Home screen"</h3>
                    <p className="text-gray-600">
                      Scroll down and tap "Add to Home screen" or "Install app"
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Confirm</h3>
                    <p className="text-gray-600">
                      Tap "Add" or "Install" to place the icon on your home screen
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 border border-gray-300">
                <p className="text-sm text-gray-600">
                  <strong>Note:</strong> The icon will appear on your home screen. Just tap it anytime to open the academy website!
                </p>
              </div>
            </div>

            {/* iPhone Instructions */}
            <div className="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)]">
              <h2 className="text-2xl font-anton uppercase mb-6 text-[#00E055]">
                For iPhone (Safari)
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Open Safari</h3>
                    <p className="text-gray-600">
                      Open Safari browser and visit the hockey academy website
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Tap the Share Button</h3>
                    <p className="text-gray-600">
                      Tap the share icon (square with arrow pointing up) at the bottom of the screen
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Select "Add to Home Screen"</h3>
                    <p className="text-gray-600">
                      Scroll down and tap "Add to Home Screen" (you may need to scroll the options)
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#00E055] text-[#0A1128] font-anton text-2xl flex items-center justify-center">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-lg mb-2">Name and Add</h3>
                    <p className="text-gray-600">
                      You can edit the name if you want, then tap "Add" in the top-right corner
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 border border-gray-300">
                <p className="text-sm text-gray-600">
                  <strong>Note:</strong> The icon will appear on your home screen alongside your other apps!
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-[#0A1128] text-white p-8 border-2 border-black text-center">
            <h2 className="text-2xl font-anton uppercase mb-4">Need Help?</h2>
            <p className="mb-4">
              If you have any questions about adding the website to your home screen, contact us:
            </p>
            <p className="text-[#00E055] font-medium">
              Coach Fafa: 076 671 3244 (WhatsApp)
              <br />
              Email: s.mashiane98@gmail.com
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InstallGuide;
