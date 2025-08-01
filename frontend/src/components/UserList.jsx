import React from 'react';

const UserList = ({ users, currentUser, loading }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        <span className="ml-2 text-gray-600">Loading users...</span>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 text-lg">👥</div>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No users online</h3>
        <p className="mt-1 text-sm text-gray-500">No one is currently active.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {users.map((user, index) => (
        <div
          key={`${user}-${index}`}
          className={`flex items-center justify-between p-4 rounded-lg border ${
            user === currentUser 
              ? 'border-indigo-200 bg-indigo-50' 
              : 'border-gray-200 bg-white hover:bg-gray-50'
          } transition-colors`}
        >
          <div className="flex items-center">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></div>
            </div>
            <div className="ml-4">
              <h4 className="text-sm font-medium text-gray-900">
                {user}
                {user === currentUser && (
                  <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    You
                  </span>
                )}
              </h4>
              <p className="text-sm text-gray-500">Online now</p>
            </div>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="ml-2 text-sm text-green-600 font-medium">Active</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
