import React from 'react'

export default function QuotesComponent() {
    function Quotes(){
        const q=[ "If you Believe in Yourself Anything is Possible"
            , "Patience is a key element of Success", "Every Sunrise is a second chance to shine" , "If You Can Dream it you can Do It"
        ];
        var ind=Math.floor(Math.random()*q.length);
        var data=q[ind];
        document.getElementById("sp").innerHTML=data
    }
    return(
        <div class="container mt-4 text-center">
            <h2>Random Quotes Generation App Through React</h2>
            <hr></hr>
            <br></br>
            <span id='sp' class="text-info fs-1"></span>
            <br></br>
            <br></br>
            <br></br>
            <button onClick={Quotes} class="btn btn-success">Click To Display The Quotes</button>
        </div>
    )
}
