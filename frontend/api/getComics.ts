import  type {Comic} from "@/types/comic"

const url=process.env.BASE_URL

if(!url){
    throw new Error("Backend url is not defined")
}

export default async function getComics(): Promise<Comic[]>{
    const baseUrl = url.replace(/\/+$/, "");
    const response=await fetch(`${baseUrl}/api/comics`)
     if (!response.ok) {
    throw new Error(`Failed to fetch comics: ${response.status}`);
  }

  return response.json();
}
