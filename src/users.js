import { useState, useEffect } from 'react';
import axios from 'axios';
import Table from './table';
function Users() {


    let [data, setData] = useState([]);
    useEffect(() => {
        async function getData() {
            try {
                let response = await axios.get('https://dummyjson.com/users');// logs the actual user data
                   setData(response.data.users);
                //    console.log(response.data.users);
                
            } catch (err) {
                console.log(err.message);
            }
        }
        getData();
    }, []);



    return (
        <div className='container'>
            <div className='row'>
                <div className='col justify-content-center text-center mt-3'>
                    <h1> Users- Basic Todo</h1>
                </div>
            </div>

            <div className='row'>
                      <Table  data ={data} />
                      
            </div>
           
            </div>
       
    )
}

export default Users