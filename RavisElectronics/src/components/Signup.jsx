import axios from 'axios'
import {useState} from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
    // define/initialize the states here 
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [customer_photo,setCustomer_photo]=useState("")

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");

    // function to handle form submit 
    const submit = async (e)=>{

        e.preventDefault()
        setLoading("Please wait as we upload your data!");

        try {
            
        //  we will use form data 
        const formData = new FormData()
        formData.append("name", name)
        formData.append("email", email)
        formData.append("phone", phone)
        formData.append("password", password)
        formData.append('address',address)
        formData.append("customer_photo",customer_photo)
    //    posting the data 
        const response =await axios.post("https://HunchoRavis.pythonanywhere.com/api/signup", formData)

        setLoading("");
        setSuccess(response.data.message);







        } catch (error) {
        setLoading("");
        setError(error.message);
        }

    }



  return (
    <div className='row justify-content-center mt-4'>
        <div className='col-md-6 card shadow p-4'>
        <h2 className='text-success'>Sign Up</h2>
        
         {loading}
         {success}
         {error}
        <br />
           
           
            <form action=""  onSubmit={submit}>
                <input type="text" 
                placeholder='Enter name'
                 required className='form-control'
                
                 onChange={(e)=>setName(e.target.value)}
                 /><br />
                 {name}
                <input type="email" placeholder='Enter Email'
                
                required className='form-control'
                value={email}
                 onChange={(e)=>setEmail(e.target.value)}
                /><br />
                {/* {email} */}
                <input type="number" placeholder='Enter Phone' 
                required className='form-control'
                value={phone}
                 onChange={(e)=>setPhone(e.target.value)}
                /><br />
                {/* {phone} */}
                <input type="password" placeholder='Enter Password'
                 required className='form-control'
                 value={password}
                 onChange={(e)=>setPassword(e.target.value)}
                 />
                 <br />
                 {/* {password} */}
                <input type="address" placeholder='Enter address' required className='form-control' onChange={(e)=>setAddress(e.target.value)}/><br />
                {/* {address} */}
                <input type="file" onChange={(e)=>setCustomer_photo(e.target.value)} />
                 <br />
                 <button type='submit' className="btn btn-dark">
                     Sign Up
                 </button>



            </form>
           <p> Already have an account? <Link to="/signin">Sign In</Link></p>
        </div>
    </div>
  )
}

export default Signup