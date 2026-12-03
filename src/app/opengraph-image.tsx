import { ImageResponse } from "next/og";
export const alt = "Seth Kovo Gonzales — Real Estate Video Editor and AI Ad Creator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:80,background:"#0a0a0a",color:"#f5f5f5",fontFamily:"sans-serif"}}><div style={{display:"flex",fontSize:30,color:"#aaa"}}>SK. / PORTFOLIO</div><div style={{display:"flex",fontSize:70,fontWeight:700,marginTop:38}}>Seth Kovo Gonzales</div><div style={{display:"flex",fontSize:34,color:"#c7c7c7",marginTop:24}}>Real Estate Video Editor · AI Ad Creator</div><div style={{display:"flex",fontSize:25,color:"#aaa",marginTop:48}}>Real estate · Creative production · KOVOSFX</div></div>,size);
}
