function ErrorMessage({ message }) {
  return (
    <div className="text-center py-20">
      <p className="text-red-500 text-lg font-medium">
        {message}
      </p>
    </div>
  );
}

export default ErrorMessage;
