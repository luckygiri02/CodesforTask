import React, { useEffect, useState } from "react";

function App() {

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const cardsPerPage = 6;

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => {

        setTimeout(() => {
          setPosts(data);
          setLoading(false);
        }, 5000);

      });

  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  const start = (page - 1) * cardsPerPage;
  const currentPosts = posts.slice(start, start + cardsPerPage);

  const totalPages = Math.ceil(posts.length / cardsPerPage);

  const removeCard = (id) => {
    const updated = posts.filter(post => post.id !== id);
    setPosts(updated);
  };

  return (
    <div>

      <h2>Posts</h2>

      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"20px"}}>

        {currentPosts.map(post => (
          <div key={post.id} style={{border:"1px solid gray",padding:"10px"}}>

            <button onClick={() => removeCard(post.id)}>❌</button>

            <h4>{post.title}</h4>
            <p>{post.body}</p>

          </div>
        ))}

      </div>

      <br/>

      <button disabled={page===1} onClick={()=>setPage(page-1)}>
        Prev
      </button>

      {[...Array(totalPages)].map((_,i)=>(
        <button key={i} onClick={()=>setPage(i+1)}>
          {i+1}
        </button>
      ))}

      <button disabled={page===totalPages} onClick={()=>setPage(page+1)}>
        Next
      </button>

    </div>
  );
}

export default App;