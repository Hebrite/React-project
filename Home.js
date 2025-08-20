import {useState} from 'react' ;
const Home = () => {
  const[blogs] = useState([
    {author:'Adeleke', body:'this is a new page', title:'Blog 1', id:1},
    {author:'Teyewer', body:'this page is great', title:'Blog 2', id:2},
    {author:'Grunty', body:'this is my page', title:'Blog 3', id:3}
  ])
  
  return (
    <div className="home">
      {blogs.map((blog)=>(
        <div className="blog-preview" key={blog.id}>
            <h2>{blog.title}</h2>
            <p>Written by {blog.author}</p>
          </div>        
))}

    </div>
    );
}
 
export default Home;