import { FaArrowLeft, FaArrowRight, FaHeadphones, FaHeart, FaMicrophone, FaMusic, FaPause, FaPlay, FaRegHeart, FaTrash } from "react-icons/fa";
import music from "../Songs.json";
import { useEffect, useRef, useState } from "react";
import { GiDrumKit, GiGuitar, GiMusicalNotes, GiPianoKeys} from "react-icons/gi";
import { BsFillMusicPlayerFill } from "react-icons/bs";
import { MdLibraryMusic, MdMusicNote } from "react-icons/md";

const App = () => {

  let [play,setplay] = useState(false);
  let [firstindex,setfirstindex] = useState(0);
  let audioref = useRef(null);
  let[imager,setimager] = useState(false);
  let [transform,settransform] =useState(false);
  let [firsticon,setfirsticon]=useState(false);
  let [secondicon,setsecondicon] = useState(false);
  let [thirdicon,setthirdicon] = useState(false);
  let[fourthicon,setfourthicon] = useState(false);
  let[fifthicon,setfifthicon] = useState(false);
  let[sixthicon,setsixthicon] = useState(false);
  let[seventhicon,setseventhicon] = useState(false);
  let[eighticon,seteighticon] = useState(false);
  let [display,setdisplay] = useState(false);
  let[name,setname] = useState("MiniPlayer");
  let [scroll,setscroll] = useState(false);
  let [wislistcontainer,setwishlistcontainer] = useState(false);
  let [refresh, setrefresh] = useState(false);


  

  let playing=()=>{
    if(!play){
      audioref.current.play();
      setimager(true);
      settransform(true);
      setfirsticon(true);
      setsecondicon(true);
      setthirdicon(true);
      setfourthicon(true);
      setfifthicon(true);
      setsixthicon(true);
      setseventhicon(true);
      seteighticon(true);
      setdisplay(true)
      setname("Playing...")
      setscroll(true);
    }else{
      audioref.current.pause();
      setimager(false);
      settransform(false);
      setfirsticon(false);
      setsecondicon(false);
      setthirdicon(false);
      setfourthicon(false);
      setfifthicon(false);
      setsixthicon(false);
      setseventhicon(false);
      seteighticon(false);
      setdisplay(false);
      setname("MiniPlayer");
      setscroll(false);
    }

    setplay(prev=>!prev);
  }

  useEffect(()=>{
    if(play){
      audioref.current.load();
      audioref.current.play();
    }
  },[firstindex]);

  let front=()=>{
    if(firstindex<music.songs.length-1){
      setfirstindex(prev=>prev+1);
    }else{
      setfirstindex(0);
    }
  }

  let back=()=>{
    if(firstindex>0){
      setfirstindex(prev=>prev-1);
    }
  }

  let hearthandle=()=>{
    let stored = JSON.parse(localStorage.getItem("wishlist")) || [];

    if(stored.includes(firstindex)){
      let updated = stored.filter(index=>index!==firstindex);
      localStorage.setItem("wishlist",JSON.stringify(updated));
    }else{
      stored.push(firstindex);
      localStorage.setItem("wishlist",JSON.stringify(stored));
    }
    setrefresh(prev => !prev);
  }

  let removeFromWishlist = (indexToRemove) => {

  let stored = JSON.parse(localStorage.getItem("wishlist")) || [];

  let updated = stored.filter(index => index !== indexToRemove);

  localStorage.setItem("wishlist", JSON.stringify(updated));

  setrefresh(prev => !prev);
};

let wishlistdata = JSON.parse(localStorage.getItem("wishlist")) || [];
let wishlistCount = wishlistdata.length;


  return <>
  
  <div id="main_container">
     <div id="icons_Up_conatiner">
      <FaMusic style={{color:"white",fontSize:"2vw"}} className={firsticon ? "firsticon" : ""}/>
      <FaHeadphones style={{color:"white",fontSize:"2vw"}} className={secondicon ? "secondicon" : ""}/>
      <GiGuitar style={{color:"white",fontSize:"2vw"}} className={thirdicon ? "thirdicon" : ""}/>
      <GiPianoKeys style={{color:"white",fontSize:"2vw"}} className={fourthicon ? "fourthicon" : ""}/>
      <GiDrumKit style={{color:"white",fontSize:"2vw"}} className={fifthicon ? "fifthicon" : ""}/>
      <BsFillMusicPlayerFill style={{color:"white",fontSize:"2vw"}} className={sixthicon ? "sixthicon" : ""}/>
      <MdLibraryMusic style={{color:"white",fontSize:"2vw"}} className={seventhicon ? "seventhicon" : ""}/>
      <MdMusicNote style={{color:"white",fontSize:"2vw"}} className={eighticon ? "eighticon" : ""}/>
     </div>
    <h1 style={{color:"white",textAlign:"center",fontSize:"4.5vw",marginTop:"-1vw"}}>{name}</h1>
          <div onClick={() => setwishlistcontainer(prev => !prev)}>
          <FaHeart id="wishlist" />
          {
             wishlistCount > 0 && (
               <span id="Count">{wishlistCount}</span>
        )
    }
  </div>
    <div id="wishlist_div" style={{display:wislistcontainer ? "flex" : "none"}}>
      <h1 style={{color:"white"}}>My WishList💖</h1>
      {
        (JSON.parse(localStorage.getItem("wishlist")) || [] ).length===0 ? <h1 style={{color:"white"}}>No songs Found</h1> : (
          JSON.parse(localStorage.getItem("wishlist") || [] ).map(index=>(
            <div key={index} id="each_song">
              <img src={music.songs[index].image} width="20%"style={{borderRadius:"0.5vw"}}/>
              <span style={{color:"white"}}>{music.songs[index].name.slice(0,20)}</span>
              <FaTrash style={{color:"white",cursor:"pointer"}} onClick={()=>removeFromWishlist(index)}/>
            </div>
          ))
        )
      }
     </div>
    <div id="all_containers">
      <div id="first_conatiner" className="image_divs">
        <GiMusicalNotes className={transform ? "translate" : ""} id="all_music_icons" style={{display:display ? "block" : "none"}}/>
      </div>
      <div id="music_container">
        <div id="image_names">
          <img src={music.songs[firstindex].image} id="image" className={imager ? "imagerotation" : ""}/>
          <audio src={music.songs[firstindex].audio} ref={audioref} onEnded={front}></audio>
          <span style={{color:"white",fontWeight:"bold"}}>{music.songs[firstindex].composer}</span>
          <div id="scroll"><span style={{color:"white"}} className={scroll ? "scroll" : ""}>{music.songs[firstindex].name}</span></div>
        </div>
        <div id="controls">
          {
           (JSON.parse(localStorage.getItem("wishlist")) || []).includes(firstindex)
         ? <FaHeart className="controls_icons" onClick={hearthandle}/>
         : <FaRegHeart className="controls_icons" onClick={hearthandle}/>
          }         
          <FaArrowLeft className="controls_icons" onClick={back}/>
          <FaArrowRight className="controls_icons" onClick={front}/>
          {
            play ? <FaPause className="controls_icons" onClick={playing}/> : <FaPlay className="controls_icons" onClick={playing}/>
          }
        </div>
    </div>
    <div id="last_container" className="image_divs">
      <GiMusicalNotes className={transform ? "translate" : ""} id="all_music_icons" style={{display:display ? "block" : "none"}}/>
    </div>
    </div>
  </div>
  
  </>
}
 
export default App;