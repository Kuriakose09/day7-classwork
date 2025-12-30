import axios from "axios";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";


function EditPost(){
    let {bookid} = useParams();
    let navigate = useNavigate();
    let [Title,setTitle]=useState('');
    let [Author,setAuthor]=useState('');
    let [Published_year,setPublished_year]=useState('');
    let [Genre,setGenre]=useState('');
    let updatePost=()=>{
        if (!Title || !Author || !Published_year || !Genre) {
            alert("All fields are required");
            return;
        }

        const year = Number(Published_year);

        if (isNaN(year)) {
            alert("Published year must be a number");
            return;
        }

        const currentYear = new Date().getFullYear();
        if (year > currentYear) {
            alert("Published year cannot be in the future");
            return;
        }

        axios.put('https://worksheet-library.mashupstack.com/books/'+bookid,{
            title : Title,
            author : Author,
            published_year : Published_year,
            genre : Genre,
        }).then(response=>{
            alert(response.data.message)
            navigate('/')
        })  
    }
     useEffect(()=>{
        axios.get('https://worksheet-library.mashupstack.com/books/'+bookid).then(response=>{
            setTitle(response.data.title);
            setAuthor(response.data.author);
            setPublished_year(response.data.published_year);
            setGenre(response.data.genre);
        })
    },[bookid]);
    return <div>
        <Navbar/>
        <div className="container">
            <div className="row">
                <div className="col-8 offset-2">
                    <h1 className="text-center">Edit Post</h1>
                </div>
                <div >
                    <label>Title</label>
                    <input type="text" className="form-control"  value={Title} onChange={(event)=>{setTitle(event.target.value)}}/><br/>
                    <label>Author</label>
                    <input type="text" className="form-control"  value={Author} onChange={(event)=>{setAuthor(event.target.value)}}/><br/>
                    <label>Published_year</label>
                    <input type="number" className="form-control"  value={Published_year} onChange={(event)=>{setPublished_year(event.target.value)}}/><br/>
                    <label>Genre</label>
                    <input type="text" className="form-control"  value={Genre} onChange={(event)=>{setGenre(event.target.value)}}/><br/>
                    <div className="form-group">
                        <button className="btn btn-primary float-right" onClick={updatePost}>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
}

export default EditPost;