// import { Fragment } from "react/jsx-runtime"
import './style.css'
import t1 from './images/thumbnail/thumbnail-1.webp'



function Test(props){
    const description=[
    {
    author:"Mary Akeredolu",
    title:"Fast and Furious",
    price:"10.99"
    },
]
    // simple function

    const clickHandler=(e)=>{
            // console.log(e.target)
            alert("Buy this book")
    }
    const complexExample=(book)=>{
        //   console.log(author.target)
          alert(description.title)
    }
        // complexExample(description[0])
    return (
        <section className='section-grid'>
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
        <div className="video-grid">
        <div className='img-container'>
        <img src={t1} className='cover-img'/>
        </div>
        <p className='text'>Author: Mary Akeredolu</p>
        <p className='text'>Title: Fast and Furious </p>
        <p className='text'>Price: $10.99 </p>
        <div className='btn-container'>
        <button className='btn' onClick={clickHandler}>Buy me</button>
        <button className='btn' onClick={complexExample} >Complex Buy Me</button>

        </div>
        </div>  
    </section>
    )
}

export default Test