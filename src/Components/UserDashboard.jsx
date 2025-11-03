import ChatInput from './ChatInput';
import ChatResponse from './ChatResponse';

const UserDashboard = ({ user, onLogout, onQuestionSubmit, response, loading, error }) => {
  return (
    <>
      <header className="bg-primary text-white py-3">
        <div className="container d-flex justify-content-between align-items-center">
          <h1>ElderEase</h1>
          <div>
        
            <button className="btn btn-light btn-sm" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container my-4">
        {error && <p className="text-danger">{error}</p>}
        <ChatInput onSubmit={onQuestionSubmit} />
        {loading && <p className="text-center my-3">Generating your response...</p>}
        <ChatResponse response={response} />
      </div>
    </>
  );
};

export default UserDashboard;