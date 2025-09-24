import { Suspense, useState } from 'react'
import Users from './users'
import Friends from './friends'
import Posts from './posts';
import './App.css'
// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
// .then(res=>res.json())

// const fetchFriends = async () =>{
//   const res = await fetch('https://jsonplaceholder.typicode.com/users')
//   return res.json();
// }
const fetchPosts = async () =>{
  const res =  await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json();
}

function App() {
  const postsPromise = fetchPosts();
  // const friendsPromise = fetchFriends();
  return (

    <>
     
      <h1>Vite + React</h1>
<Suspense fallback = {<h4>Posts are coming.....</h4>} >
<Posts postsPromise={postsPromise}></Posts>
</Suspense>

     {/* <Suspense fallback={<h3>loading...</h3>}>
       <Users fetchUsers = {fetchUsers}></Users>
     </Suspense> */}
     {/* <Suspense fallback ={<h3>friends sre coming for treat...</h3>} >
     <Friends friendsPromise = {friendsPromise}></Friends>
     </Suspense> */}
    
    </>
  )
}

export default App
