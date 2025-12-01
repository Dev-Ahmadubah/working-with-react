const messages = [];

function MessageList() {
  if (messages.length === 0) {
    return <p className="empty-state">No new messages</p>;
  }

  return (
    <ul className="stacked-list">
      {messages.map((message, index) => (
        <li key={index}>{message}</li>
      ))}
    </ul>
  );
}

export default MessageList;

