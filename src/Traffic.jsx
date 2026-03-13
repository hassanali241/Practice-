import {useState, useEffect} from 'react'
import './App.css'



function Trafficsignal(){

    const [initial, changeInitial] = useState('red')

useEffect( ()=> {
    const int = setInterval( () => 
        {
            changeInitial((prev) => {
                if(prev == 'red')
                    return 'yellow'
                else if (prev == 'yellow')
                    return 'green'
                else if (prev == 'green')
                    return 'red'
            })

        } ,3000)

        return ()=> clearInterval(int)
} ,[])

    return(
        <div>
        { initial == 'red' && <div className='red' ></div>  }
        <div> </div>
        { initial == 'yellow' && <div className='yellow'></div>}
        <div> </div>
        { initial == 'green' &&  <div className='green'></div>}
        </div>
    )
}
export default Trafficsignal