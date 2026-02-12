const PaymentSuccessModal = () =>{

    return(
         <div id="modal-overlay" className="fixed  bg-black bg-opacity-50 backdrop-blur-sm animate-fade-in z-50">
        
    
        <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 animate-slide-up overflow-hidden">
                
               
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 px-8 pt-8 pb-6 text-center">
                    <div className="mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pulse-once">
                        {/* <svg className="w-10 h-10 text-white animate-checkmark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
                        </svg> */}
                    </div>
                    
                    <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">Payment Successful!</h2>
                    <p className="text-gray-600 text-sm">Your transaction has been completed successfully</p>
                </div>
                
               
                <div className="px-8 py-6 space-y-4">
                    <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 text-sm">Amount Paid</span>
                            <span className="text-lg font-bold text-gray-800">$129.99</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 text-sm">Transaction ID</span>
                            <span className="text-sm font-mono text-gray-700 bg-white px-2 py-1 rounded border">#TXN-789456123</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 text-sm">Payment Method</span>
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-5 bg-gradient-to-r from-blue-600 to-blue-400 rounded text-white text-xs flex items-center justify-center font-bold">
                                    VISA
                                </div>
                                <span className="text-sm text-gray-700">••••4242</span>
                            </div>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600 text-sm">Date & Time</span>
                            <span className="text-sm text-gray-700">May 27, 2025 at 2:34 PM</span>
                        </div>
                    </div>
                    
                  
                    <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-blue-800">Receipt sent to your email</p>
                            <p className="text-xs text-blue-600">john.doe@example.com</p>
                        </div>
                    </div>
                </div>
                
              
                <div className="px-8 pb-8 space-y-3">
                    <button  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-[1.02] shadow-lg hover:shadow-xl">
                        Download Receipt
                    </button>
                    
                    <button  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-all duration-200">
                        Continue Shopping
                    </button>
                </div>
                
            </div>
        </div>
    </div>
    );
}

export default PaymentSuccessModal;