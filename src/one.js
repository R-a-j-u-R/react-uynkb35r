import React from 'react';
import Two from './two';
export const Context = React.createContext();
export default function One() {
  return (
    <>
      <h1>asaa</h1>
      <Context.Provider value={{ name: 'raju' }}>
        <Two />
      </Context.Provider>
    </>
  );
}
