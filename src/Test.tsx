interface PropType{
    fname:string,
    age:number,
    ArrObj:{
        name:string,age:number
    }[],
    objArr:{
        arrStr:string[],
        arrNum : number[],
        arrBool: boolean[]
    }
}

const Test = ({fname,age,ArrObj,objArr}:PropType) => {
  return <>
    <div>Test {fname} {age}</div>
    <div>{ArrObj.map((res,index) => <p key={index}>{res.age}</p>)}</div>
    <div>{objArr.arrStr.map((res,index) => <p key={index}>{res}</p>)}</div>
  </>
}

export default Test