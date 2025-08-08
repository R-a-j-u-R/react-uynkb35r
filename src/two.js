import React from 'react';
import { Context } from './one';
export default function Two() {
  const { name } = React.useContext(Context);
  console.log(name, 'name');
  return (
    <>
      <h1>sasa={name}</h1>
    </>
  );
}
