import React, { useState } from "react";
import API from "../services/api";

function BlockchainPage(){

  const [blocks,setBlocks] = useState([]);

  const getBlockchain = async () => {

    try{

      const res = await API.get("/blockchain");

      setBlocks(res.data);

    }catch(error){

      alert("Failed to fetch blockchain");

    }

  };

  return(

    <div style={{padding:"40px"}}>

      <h2>Blockchain Ledger</h2>

      <button onClick={getBlockchain}>
        Load Blockchain
      </button>

      <br/><br/>

      <div style={{
        display:"flex",
        flexWrap:"wrap",
        alignItems:"center"
      }}>

        {blocks.map((block,index)=>(
          <React.Fragment key={index}>

            <div style={{
              border:"2px solid black",
              padding:"15px",
              margin:"10px",
              width:"250px",
              background:"#f5f5f5"
            }}>

              <h3>Block {block.index}</h3>

              <p><b>Timestamp:</b> {block.timestamp}</p>

              <p><b>Hash:</b></p>
              <small>{block.hash}</small>

              <p><b>Previous:</b></p>
              <small>{block.previousHash}</small>

              <p><b>Data:</b></p>
              <pre>{JSON.stringify(block.data,null,2)}</pre>

            </div>

            {index < blocks.length-1 && (
              <h2>➡️</h2>
            )}

          </React.Fragment>
        ))}

      </div>

    </div>

  );
}

export default BlockchainPage;