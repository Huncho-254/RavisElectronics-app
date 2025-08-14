import axios from 'axios'
import {useState} from 'react'
import { Link } from 'react-router-dom'

const Addelectronic = () => {
  const [name, setName] = useState("")
  const [brand,setBrand] = useState("")
  const [model,setModel ] = useState("")
  const [specifications,setSpecifications ] = useState("")
  const [price,setPrice ] = useState("")
  const [stock_quantity,setStock_quantity ] = useState("")
  const [warranty_period,setWarranty_period] = useState("")
  const [electronic_photo, setElectronic_Photo] = useState("")
  
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")


  const submit  = async(e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try {
      const data = new FormData()
      data.append("name",name)
      data.append("brand",brand)
      data.append("model", model)
      data.append("specifications",specifications)
      data.append("price",price)
      data.append("stock_quantity",stock_quantity)
      data.append("warranty_period",warranty_period)
      data.append("electronic_photo", electronic_photo)

      const response = await axios.post("https://HunchoRavis.pythonanywhere.com/api/add_electronic", data)

      setLoading("")
      setSuccess(response.data.success)




    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
  }
  


  return (
    <div className='row justify-content-center mt-5'>
      <div className="col-md-6 card shadow p-4">
      <nav className="navbar p-3">
      <Link to='/' className="btn btn-dark">GET ALL ELECTRONICS</Link>
</nav>

           <h1 className='text-success' >Add Electronic</h1>
           <p className="text-success"> {success}</p>
           <p className="text-danger"> {error}</p>
           <p className="text-warning"> {loading}</p>

           <form onSubmit={submit}>
              <input type="text" className="form-control" placeholder='Enter electronic name'
              onChange={(e)=>setName(e.target.value)} value={name}
              /><br />
              {/* bind product name  */}
              {name}
              <input type="text"  className='form-control' placeholder='Enter electronic brand' onChange={(e)=>setBrand(e.target.value)} value={brand}/><br />
              {/* bind  brand  */}
              {brand}
              <input type="text" className="form-control" placeholder='Enter electronic model' onChange={(e)=>setModel(e.target.value)} value={model}/><br />
                 {/* bind model */}
                 {model}
              <input type="text" className='form-control' placeholder='Enter electronic specifications' onChange={(e)=>setSpecifications(e.target.value)} value={specifications}/> <br />
                 {/* Bind specifications */}
                 {specifications}
              <input type="text" className='form-control' placeholder='Enter electronics price' onChange={(e)=>setPrice(e.target.value)} value={price}/> <br />
                 {/* bind price */}
                 {price}
              <input type="text" className='form-control' placeholder='Enter stock quantity' onChange={(e)=>setStock_quantity(e.target.value)} value={stock_quantity}/> <br />
                 {/* bind stock_quantity */}
                 {stock_quantity}
                 <input type="text" className='form-control' placeholder='Enter warranty period' onChange={(e)=>setWarranty_period(e.target.value)} value={warranty_period}/> <br />
                 {/* bind warranty period */}
                {warranty_period}
              <input type="file" className="form-control"   accept="image/*"
              onChange={(e) => setElectronic_Photo(e.target.files[0])}  />

              <br />
           
              <button type='submit' className="btn btn-dark w-100">Add product</button>
           </form>
      </div> 
    </div>
  )
}

export default Addelectronic;