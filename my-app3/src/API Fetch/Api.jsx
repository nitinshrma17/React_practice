import React, { useEffect, useState } from 'react'

function Api() {


    const [post, setPost] = useState([])
    useEffect(() => {
        const p = new Promise((resolve, reject) => {
            fetch("https://jsonplaceholder.typicode.com/posts")
                .then((response) => { return response.json() })
                .then((data) => { setPost(data) })
                .catch((error) => {
                    console.log(error);
                })
        })
    }, [])

    //  Another API fetch
    const [user, setUser] = useState([])
    useEffect(() => {
        const q = new Promise((resolve, reject) => {
            fetch("https://jsonplaceholder.typicode.com/users")
                .then((response) => { return response.json() })
                .then((data) => { setUser(data) })
                .catch((error) => {
                    console.log(error);
                })
        })
    }, [])

    const [us, setUs] = useState("")

    const [id, setId] = useState("")

    return (
        <div style={{ display: "flex", gap: "50px" }}>

            <div style={{ border: "none", width:"300px",height: "150px", borderRadius: "10px", padding: "10px", overflowY: "scroll" }} >
                <input style={{ marginBottom: "5px",borderRadius:"10px",padding:"10px",width:"90%" }} type="number" value={id} onChange={(e) => setId(e.target.value)} />

                {
                    post.filter((e) => e.id === Number(id))
                        .map((e) => (
                            <div key={e.id} style={{ marginBottom: "10px", fontFamily: "Arial, Helvetica, sans-serif" }}>
                                Id : {e.id} <br />
                                Title : {e.title}
                            </div>
                        ))
                }
            </div>

            <div style={{width:"300px",overflowY:"scroll",height:"150px"}}>
                <input type="text" value={us} style={{ borderRadius: "20px",padding:"10px",marginBottom:"5px", width:"90%",borderColor: "red"}} onChange={(e) => setUs(e.target.value)} />

                {
                    us
                    &&
                    user.filter((e) => e.name.toLowerCase().startsWith(us.toLowerCase()))
                        .map((e) => (
                            <div key={e.id} >{e.id} . {e.name}</div>
                        ))
                }

            </div>

        </div>
    )
}

export default Api
