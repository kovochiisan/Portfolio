import { ImageResponse } from "next/og";
export const alt = "Seth Kovo Gonzales — Video Editor, AI Creator & Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraphImage() {
  return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:88,background:"#101010",color:"white",fontFamily:"sans-serif"}}><div style={{display:"flex",fontSize:28,color:"#aaaaaa",letterSpacing:5}}>SK. / SELECTED WORK</div><div style={{display:"flex",fontSize:76,fontWeight:700,marginTop:40}}>Seth Kovo Gonzales</div><div style={{display:"flex",fontSize:33,color:"#d0d0d0",marginTop:22}}>Video Editor · AI Creator · Developer</div><div style={{display:"flex",fontSize:26,color:"#ef525b",marginTop:52}}>Real estate • AI ads • KOVOSFX</div></div>,size);
}
