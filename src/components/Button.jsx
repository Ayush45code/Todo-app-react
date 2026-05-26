

const Button = (props) => {


  return (<>
    <button onClick={props.Click} className="bg-black text-white"  >{props.text} </button>

    </>
  )
}

export default Button;