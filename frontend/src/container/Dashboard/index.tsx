import { useDispatch, useSelector } from "react-redux";
import SubscriptionPlans from "../../components/SubscriptionPlans/SubscriptionPlansModal";
import ExpenseChart from "./addons/BarChart";
import { setToken } from "../../store/slices/authSlice";
import { setUser } from "../../store/slices/userSlice";
import { useState } from "react";
import { useGetData, usePostData } from "../../hooks/useAPIHooks";
import NotificationService from "../../utils/NotificationService";
import { queryClient } from "../../main";

function getRelativeTime(dateString) {
  // Parse the ISO date string
  const date = new Date(dateString);
  const now = new Date();

  // Calculate difference in seconds
  const diffInSeconds = Math.floor((now - date) / 1000);

  // Less than a minute
  if (diffInSeconds < 60) {
    return "just now";
  }

  // Less than an hour
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return diffInMinutes === 1 ? "1m ago" : `${diffInMinutes}m ago`;
  }

  // Less than a day
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return diffInHours === 1 ? "1h ago" : `${diffInHours}h ago`;
  }

  // Less than a week
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return diffInDays === 1 ? "1d ago" : `${diffInDays}d ago`;
  }

  // Less than a month
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return diffInWeeks === 1 ? "1w ago" : `${diffInWeeks}w ago`;
  }

  // Less than a year
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return diffInMonths === 1 ? "1mo ago" : `${diffInMonths}mo ago`;
  }

  // Years
  const diffInYears = Math.floor(diffInDays / 365);
  return diffInYears === 1 ? "1y ago" : `${diffInYears}y ago`;
}

const Dashboard = () => {
  const dispatch = useDispatch();
  const [user_query, setUserQuery] = useState("");
  const { notifyError } = NotificationService();

  const [currentChat, setCurrentChat] = useState<any>("");
  const user = useSelector((state: any) => state?.user);
  const data = useGetData({
    endPoint: `users/${user?.user?.id}/chats`,
    key: ["getUserData"],
    enabled: !!user?.user,
  });

  const { mutateAsync } = usePostData((formData) => {
    console.log(formData);
    // if(currentChat){
    // let copy= {...currentChat,messages:[...currentChat.messages]}
    // copy.push(formData.messages[formData.messages.length-1])
    // setCurrentChat(copy)
    setCurrentChat(formData);
    queryClient.invalidateQueries({ queryKey: ["getUserData"] });
    // return
    // }
  });

  console.log("my chats:", data);

  const handleLogOut = () => {
    dispatch(setToken(""));
    dispatch(setUser({}));
  };

  const askSomethingAIAssistent = async (formData: any) => {
    if (!user_query) {
      notifyError("User query can't be empty");
      return;
    }
    let payload = {
      query: user_query,
    };
    if (currentChat) {
      payload["topic_id"] = currentChat.id;
    }
    await mutateAsync({
      endPoint: `users/ask/${user.user.id}`,
      data: payload,
      isJSONPayload: true,
    });
  };
  return (
    // <div className="bg-green-400">
    //     This is my Dashboard
    // </div>
    <div>
      {/* <SubscriptionPlans /> */}
      {/* <ExpenseChart /> */}
      <div id="chatApp" className=" h-screen w-screen flex bg-gray-900">
        <div
          id="sidebar"
          className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col"
        >
          <div className="p-4 border-b border-gray-700">
            {/* // <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-lg hover:opacity-90 transition duration-300 transform hover:scale-105">
            //   + New Chat
            // </button> */}
            <button
              className="w-full netflix-red text-white font-bold py-3 rounded-lg transition duration-300 transform hover:scale-105"
              onClick={() => {
                setCurrentChat("");
              }}
            >
              + New Chat
            </button>
          </div>

          {/* <div className="flex-1 overflow-y-auto p-4 space-y-2">
            <div id="chatHistory"></div>
          </div> */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {data && data.data ? (
              data.data.map((item: any) => {
                return (
                  <div
                    className={`sidebar-item p-3 rounded-lg cursor-pointer bg-gray-700 ${currentChat && currentChat.id == item.id ? "border-l-4 border-red-600" : "transition-all duration-200"}`}
                    onClick={() => {
                      setCurrentChat(item);
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate text-sm">
                          {item.topic}
                        </p>
                        <div className="flex items-center mt-1 text-xs text-gray-400">
                          <svg
                            className="w-3 h-3 mr-1"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="2"
                              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                            ></path>
                          </svg>
                          <span>{item.messages.length} messages</span>
                          <span className="mx-1">•</span>
                          <span>{getRelativeTime(item.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <></>
            )}

            {/* <div className="sidebar-item p-3 rounded-lg cursor-pointer hover:bg-gray-700 transition-all duration-200">
        <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
                <p className="text-gray-300 font-medium truncate text-sm">Microservices architecture patterns</p>
                <div className="flex items-center mt-1 text-xs text-gray-500">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                    </svg>
                    <span>8 messages</span>
                    <span className="mx-1">•</span>
                    <span>1d ago</span>
                </div>
            </div>
        </div>
    </div> */}
          </div>

          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center space-x-3">
              {/* // <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold"> */}
              <div className="w-10 h-10 netflix-red rounded-full flex items-center justify-center text-white font-bold">
                <span id="userInitial">{user.user.name[0]}</span>
              </div>
              <div className="flex-1">
                <p className="text-white font-medium" id="userName">
                  {user.user.name}
                </p>
                <p className="text-gray-400 text-sm">Free Plan</p>
              </div>
              <button
                onClick={handleLogOut}
                className="text-gray-400 hover:text-white"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
            <h2
              className="text-white text-xl w-96 truncate font-bold"
              id="chatTitle"
            >
              {currentChat ? currentChat.topic : "New Conversation"}
            </h2>
            <button className="text-gray-400 hover:text-white lg:hidden">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>

          <div
            id="messagesContainer"
            className="flex-1 overflow-y-auto p-6 space-y-6"
          >
            {currentChat ? (
              currentChat?.messages.map((item2) => (
                <>
                  <div className="chat-bubble flex justify-end mb-6">
                    <div className="max-w-3xl netflix-red rounded-2xl p-4 shadow-lg">
                      <p className="text-white font-medium text-base leading-relaxed">
                        {item2.query}
                      </p>
                    </div>
                  </div>
                  <div className="chat-bubble flex justify-start mb-6">
                    <div className="max-w-3xl bg-gray-700 rounded-2xl p-4 shadow-lg">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 netflix-red rounded-full flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="2"
                              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                            ></path>
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm font-medium mb-2">
                            Netflix AI Assistant
                          </p>
                          <div className="text-gray-200 text-base leading-relaxed whitespace-pre-wrap">
                            {item2.content}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ))
            ) : (
              <div className="text-center py-20">
                {/* // <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-full mb-4"> */}
                <div className="inline-block netflix-red p-4 rounded-full mb-4">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  How can I help you today?
                </h3>
                <p className="text-gray-400">
                  Ask me anything and I'll do my best to assist you.
                </p>
              </div>
            )}
          </div>

          <div className="bg-gray-800 border-t border-gray-700 p-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center space-x-4 bg-gray-700 rounded-lg p-2">
                <input
                  type="text"
                  value={user_query}
                  onChange={(e) => {
                    setUserQuery(e.target.value);
                  }}
                  id="messageInput"
                  placeholder="Type your message here..."
                  className="flex-1 bg-transparent text-white placeholder-gray-400 focus:outline-none px-4 py-2"
                  // onkeypress="handleKeyPress(event)"
                />
                {/* // <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-lg hover:opacity-90 transition duration-300 transform hover:scale-105"> */}
                <button
                  className="netflix-red text-white p-3 rounded-lg transition duration-300 transform hover:scale-105"
                  onClick={askSomethingAIAssistent}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    ></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
