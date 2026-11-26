//import React from "react";

/*
const Hello = () => {
         return (
                <div className="heading" >
                    <h1>Hello</h1>
                    <p>Comment ça va ?</p>
                </div>
        )
}
*/

/*
const Hello = () => {
    const myStyle = { backgroundColor : 'red', color : 'blue', marginTop: 5 };

         return (
                <div style={myStyle} >
                    <h1>Hello</h1>
                    <p>Comment ça va ?</p>
                </div>
        )
}
*/

/*
const World = () => {
    return (
        <span>world</span>
    )
}

const Hello = () => {
    const items: string[] = ['Pain', 'Beurre', 'Boursin'];

    return (
        //<div>
        //<React.Fragment>
        <>
            <h1>Ma liste de courses</h1>
            <ul>
                {items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <h2>Hello <World /></h2>
        </>
        //</React.Fragment>
        //</div>
    )
} 
*/

type HelloProps = {
    firstname: string
}

// Component
const Hello = (Name : HelloProps) => {

    return (
        <>
            <h1>Hello {Name.firstname}</h1>
            <p>Comment ça va ?</p>
        </>
    )
} 

export default Hello;