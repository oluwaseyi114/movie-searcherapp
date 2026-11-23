import { useState } from "react"
 import'./css/SearchBar.css'

function SearchBar(onSearch){
    const[query,setQueary]=useState("")


    const handleSubmit=(e)=>{
        e.preventDefault()
    if(onSearch && query.trim()){
        onSearch(query)
    }
    }
    const handleClear = ()=>{
        setQueary("")
        if(onSearch){
            onSearch

        }
    }
    return(
        <form className="search-bar"  onSubmit={handleSubmitandlesubmit}>
            <div className="search-input-container">
            <input type="text"  placeholder="Search for moviess....."
             value={query}
             className="search-input"
             onChange={
               (e)=>{
                setQueary(e.target.value)
               } 
            }/>
            </div>
            <button type="submit" className="search-button"> Search</button>
 

        </form>
    )
}
export default SearchBar