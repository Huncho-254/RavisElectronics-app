import axios from 'axios';
import {useState} from 'react'
import { Link, useLocation } from 'react-router-dom'

const MakePayment = () => {
    const {electronic} = useLocation().state || {};
    // console.log("product" , product)
    //Hooks to Hold Phone Number and success Message
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("")

    const submit = async (e) =>{
        e.preventDefault()
        setMessage("Please wait as we process")
        const data = new FormData()
        data.append("phone", phone)
        data.append("amount", electronic.price)
        const response = await axios.post(
            "https://HunchoRavis.pythonanywhere.com/api/mpesa_payment",data);

          setMessage("Please Complete Payment on Your Phone")
    }

  return (
    <div className='row justify-content-center mt-5'>
        <Link to="/" className=''>Get electronics</Link>
           <h1 className='text-success'>Make Payment - Lipa NA MPESA</h1>
           <div className="col-md-6 card shadow p-4">
           {/* <h5 className='mt-2'>{electronic.name}</h5> */}
              {/* <p className='text-muted '>{brand.brand}</p> */ }
              {/* <b className='text-warning'>{model.model}</b><br /> */}
              {/* <p className='text-info'>{specifications}</p><br /> */}
              {/* <b className='text-warning'>{price}</b><br /> */}
              {/* <b className='text-success'>{stock_Quantity}</b><br /> */}
               {/* <b className='text-danger'>{warranty_period}</b><br /> */}

              <form  onSubmit={submit}>
                <input type="text" className="form-control" placeholder='Enter phone 254XXXXXXXXXXX' value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                <br />
                <button className='btn btn-dark' type='submit'>
                       Make Payment
                    </button>
              </form>
           </div>

    </div>
  )
}

export default MakePayment