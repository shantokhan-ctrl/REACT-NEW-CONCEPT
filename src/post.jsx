export default function Post({post}){
    return(
        <div className="card">
            <h5>{post.title}</h5>
            <h6>{post.id}</h6>
            <p>{post.body}</p>
        </div>
    )
}