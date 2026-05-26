import Button from "./Button";

 const Work = (props) => {

  



  
  return (<>
    <div>{props.no+1} {props.name}</div>
    <div>
      <Button Click={()=>{props.del(props.id)}} text="delete" />
    </div>

    </>
    
  )
}
export default Work;
