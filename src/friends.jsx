import { use } from "react";
import Friend from "./friend1";

export default function Friends({friendsPromise}){
    const friends = use(friendsPromise);
    console.log(friends)
    return(
        <div className="card">
            <h3>all friends:{friends.length}</h3>
            {
                friends.map(friend => <Friend key={friend.id} friend={friend}></Friend> )
            }
        </div>
    )
}