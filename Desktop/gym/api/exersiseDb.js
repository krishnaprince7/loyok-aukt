import axios from "axios";
import { rapidapi } from "../constants";

const baseurl ="https://exercisedb.p.rapidapi.com";

const apicall = async (url, params)=>{
    try{
        const options ={
            method:'GET',
            url,
            params,
            headers:{
                'x-rapidapi-key': 'fa61501aa3mshec882af27638c71p12174cjsnce586b0d91e8',
                'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
            }
        };

        const response = await axios.request(options); 
    return response.data;
    }catch(error){
        console.log("error", error.message)
    }
}

export const fetchExersisesByBodyParts = async (bodypart)=>{
    
    let data = await apicall(`${baseurl}/exercises/bodyPart/${bodypart}`);

    return data;
}