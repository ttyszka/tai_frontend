// import React from 'react';
// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// function RequireAuth({ children }) {
//   const { user } = useAuth();

//   if (!user) {
//     // Jeśli brak sesji, wyrzucamy na stronę logowania
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

// export default RequireAuth;