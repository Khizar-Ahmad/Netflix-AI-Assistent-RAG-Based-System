import { usePostData } from "../../hooks/useAPIHooks";
import { useSelector } from "react-redux";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51QlXjlHIYFKBpOzUeDpXdPk3GsjIEZAJ4lhYinECo2YR7qDpoBF86loPSgCTbqTooQ7EtZ6tTkAjJyLK9Eams0GB00IpT2IRPf");

const SubscriptionPlans = () =>{

  const user = useSelector((state: any) => state?.user);
  const {mutateAsync:subscribePlan} = usePostData(()=>{
          alert('Payment Done!');
  });
  // console.log(user);

  const paymentHandler = async (val:any) =>{
  console.log('subscription user',user);
    if(val==='Basic'){
      const response =  await subscribePlan({
          endPoint:'users/createSubscriptionSession',
          data: {
           email: user?.user?.email,
           priceId: 'price_1R1McYHIYFKBpOzUjmwkMh8U',
          },
          isJSONPayload:true
        });
        console.log(response);
         const stripe = await stripePromise;
    stripe.redirectToCheckout({sessionId: response?.sessionId });
    }else if(val==='Standard'){
     const response= await subscribePlan({
        endPoint:'users/createSubscriptionSession',
        data: {
         email: user?.user?.email,
         priceId: 'price_1R1MrcHIYFKBpOzUgsVdc5N5',
        },
        isJSONPayload:true
      });
       console.log(response);
        const stripe = await stripePromise;
     stripe.redirectToCheckout({sessionId: response?.sessionId });
    }else if(val==='Premium'){
     const response= await subscribePlan({
        endPoint:'users/createSubscriptionSession',
        data: {
         email: user?.user?.email,
         priceId: 'price_1R1MrcHIYFKBpOzUWsMMKdxu',
        },
        isJSONPayload:true
      });
       console.log(response);
        const stripe = await stripePromise;
    stripe.redirectToCheckout({sessionId: response?.sessionId });
    }

  }

    return(
        <>
        { !user?.user?.subscriptionActive&&
     <div id="subscriptionModal" className="modal-backdrop fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-48">
    <div className="modal-content bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 overflow-hidden">
     
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Subscription Plans</h2>
          <button id="closeModal" className="text-white hover:text-gray-200 focus:outline-none">
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        <p className="mt-2 opacity-90">Unlock premium features for your expense tracker</p>
      </div>

     
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="plan-card bg-white border rounded-xl p-6 shadow-md cursor-pointer" data-plan="quarterly" onClick={()=>{
            paymentHandler('Basic');
          }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Basic</h3>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">3 MONTHS</span>
            </div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900">$10</span>
              <span className="text-gray-500 ml-1">/ quarter</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Basic expense tracking</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Monthly reports</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Up to 3 budgets</span>
              </li>
            </ul>
            <p className="text-sm text-gray-500 mb-4">Best for individuals just starting out</p>
          </div>

          <div className="plan-card bg-white border rounded-xl p-6 shadow-md cursor-pointer" data-plan="biannual" onClick={()=>{
            paymentHandler('Standard');
          }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Standard</h3>
              <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-semibold rounded-full">6 MONTHS</span>
            </div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900">$15</span>
              <span className="text-gray-500 ml-1">/ 6 months</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Advanced expense tracking</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Weekly & monthly reports</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Up to 10 budgets</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Data export options</span>
              </li>
            </ul>
            <p className="text-sm text-gray-500 mb-4">Perfect for households</p>
          </div>

         
          <div className="plan-card bg-white border rounded-xl p-6 shadow-md cursor-pointer relative" data-plan="annual" onClick={()=>{
            paymentHandler('Premium');
          }}>
            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white text-xs py-1 px-3 rounded-full font-bold shadow-md">
              BEST VALUE
            </div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Premium</h3>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full">1 YEAR</span>
            </div>
            <div className="mb-4">
              <span className="text-3xl font-bold text-gray-900">$25</span>
              <span className="text-gray-500 ml-1">/ year</span>
            </div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Premium expense tracking</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Custom reports & analytics</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Unlimited budgets</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Investment tracking</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                <span className="text-gray-600">Priority support</span>
              </li>
            </ul>
            <p className="text-sm text-gray-500 mb-4">Ideal for financial enthusiasts</p>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="text-gray-700 font-medium mb-2">All plans include:</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex items-center">
              <i className="fas fa-lock text-indigo-500 mr-2"></i>
              <span className="text-gray-600 text-sm">Secure data encryption</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-sync text-indigo-500 mr-2"></i>
              <span className="text-gray-600 text-sm">Cross-device syncing</span>
            </div>
            <div className="flex items-center">
              <i className="fas fa-headset text-indigo-500 mr-2"></i>
              <span className="text-gray-600 text-sm">Email support</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-500">Cancel anytime. All plans come with a 7-day free trial.</p>
          </div>
          {/* <button id="continueButton" className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 disabled:opacity-50" disabled>
            Continue with <span id="selectedPlan">No Plan</span>
          </button> */}
        </div>
      </div>
    </div>
  </div>}
        </>
    );
}

export default SubscriptionPlans;