import axios from 'axios'
import {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "../App.css"

const Getelectronics = () => {
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")
  const [electronics, setElectronics] = useState([])
  const navigate = useNavigate()

  // function to Getproducts 
  const Getelectronics = async ()=>{
      setLoading("Please wait...")
      try {
          const response = await axios.get("https://HunchoRavis.pythonanywhere.com/api/get_all_electronics")
          setElectronics(response.data)
      } catch (error) {       
        setLoading("")
        setError(error.message)
        
      }
  }

  useEffect( ()=>{
     Getelectronics()
    } , [])
    
    //  console.log("products", products)
  const img_url = "https://HunchoRavis.pythonanywhere.com/static/images/"
  return (
    <div className='row container-fluid'>
      <nav className=" m-4">
            <Link to='/addelectronic' className="btn btn-dark mx-2">UPLOAD PRODUCTS</Link>
            <Link to='/signin' className="btn btn-dark mx-2 ">Sign In</Link>
            <Link to='/signup' className="btn btn-dark mx-2">Sign Up</Link>
</nav>
        <h1 className='text-success'>Available electronics</h1>

        {electronics.map( (electronic, index) =>( 
  <div className="col-md-3 justify-content-center mb-4">
  <div className="card shadow card-margin">
           <img src={img_url + electronic.electronic_photo} className="electronic_img mt-4" alt="" />
           <div className="card-body">
              <h5 className='mt-2'>{electronic.name}</h5>
              {/* <p className='text-muted '>{brand.brand.slice(0, 10)}</p> */}
              {/* <b className='text-warning'>{model.model}</b><br /> */}
              {/* <p className='text-info'>{specifications}</p><br /> */}
              {/* <b className='text-warning'>{price}</b><br /> */}
              {/* <b className='text-success'>{stock_Quantity}</b><br /> */}
              {/* <b className='text-danger'>{warranty_period}</b><br /> */}
              <button className='btn btn-dark mt-2 w-100' 
              
              onClick={()=>navigate('/makepayment',{state:{electronic}})}
              >Buy Now</button>
           </div>

       </div>
</div>
         ) )}
      
    </div>
  )
}

export default Getelectronics;