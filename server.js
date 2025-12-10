const express=require("express");
const cors=require("cors");
const {init,run,get,all}=require("./db");
const PORT=3333;
const app=express();
app.use(cors());
app.use(express.json());
init();

app.get("/tasks",async(req,res)=>res.json((await all("SELECT * FROM tasks")).map(t=>({...t,done:t.done===1}))));

app.post("/tasks",async(req,res)=>{
  const {title}=req.body;
  if(!title)return res.status(400).json({error:"title obrigatório"});
  const r=await run("INSERT INTO tasks(title,done) VALUES(?,0)",[title]);
  const t=await get("SELECT * FROM tasks WHERE id=?", [r.id]);
  res.status(201).json({...t,done:t.done===1});
});

app.put("/tasks/:id",async(req,res)=>{
  const {title}=req.body;
  const id=req.params.id;
  await run("UPDATE tasks SET title=? WHERE id=?",[title,id]);
  const t=await get("SELECT * FROM tasks WHERE id=?", [id]);
  res.json({...t,done:t.done===1});
});

app.put("/tasks/:id/done",async(req,res)=>{
  const id=req.params.id;
  await run("UPDATE tasks SET done=1 WHERE id=?",[id]);
  const t=await get("SELECT * FROM tasks WHERE id=?", [id]);
  res.json({...t,done:t.done===1});
});

app.delete("/tasks/:id",async(req,res)=>{
  await run("DELETE FROM tasks WHERE id=?",[req.params.id]);
  res.status(204).send();
});

app.listen(PORT,()=>console.log("Rodando em http://localhost:"+PORT));