const ChatResponse = ({ response }) => {
  if (!response) return null;

  // Extract text from response
  let responseText = "";
  
  if (typeof response === 'string') {
    responseText = response;
  } else {
    try {
      // Try to extract from Gemini response structure
      responseText = response.candidates?.[0]?.content?.parts?.[0]?.text || 
                    "No routine found.";
    } catch {
      responseText = "Error: Could not parse response";
    }
  }

  return (
    <div className="container my-4">
      <h3>Your Personalized Routine</h3>
      <div className="card p-3 mb-3">
        <div style={{ whiteSpace: 'pre-line', lineHeight: '1.6' }}>
          {responseText}
        </div>
      </div>
    </div>
  );
};

export default ChatResponse;