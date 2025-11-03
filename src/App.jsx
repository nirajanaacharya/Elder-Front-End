import { useState } from 'react';
import './App.css';
import AuthForm from './Components/AuthForm';
import UserDashboard from './Components/UserDashboard';
import { fetchchatResponse } from './services/api';
import { signup, login } from './services/authApi';

function App() {
  const [user, setUser] = useState(null);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAuth = async (formData, isLogin) => {
    try {
      let result;
      if (isLogin) {
        result = await login(formData.email, formData.password);
      } else {
        result = await signup(formData);
      }
      
      setUser(result.user || { username: formData.username });
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || "Authentication failed");
    }
  };

  const handleQuestionSubmit = async (question) => {
    setLoading(true);
    setResponse(null);
    setError(null);

    try {
      const apiResponse = await fetchchatResponse(question);
      setResponse(apiResponse);
    } catch (err) {
      setError("Failed to get response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setResponse(null);
    setError(null);
  };

  if (!user) {
    return (
      <div className="App">
        <header className="bg-primary text-white text-center py-4">
          <h1>ElderEase</h1>
          <p>Your Personal Health Assistant</p>
        </header>
        <AuthForm onAuth={handleAuth} />
        {error && <div className="alert alert-danger text-center mx-3">{error}</div>}
      </div>
    );
  }

  return (
    <div className="App">
      <UserDashboard 
        user={user}
        onLogout={handleLogout}
        onQuestionSubmit={handleQuestionSubmit}
        response={response}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default App;