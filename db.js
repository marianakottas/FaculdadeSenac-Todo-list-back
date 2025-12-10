const sqlite3=require("sqlite3").verbose();
const path=require("path");
const DB_PATH=path.join(__dirname,"data.sqlite");
const db=new sqlite3.Database(DB_PATH);
const init=()=>new Promise((res,rej)=>db.run(`CREATE TABLE IF NOT EXISTS tasks(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,done INTEGER NOT NULL DEFAULT 0,created_at TEXT DEFAULT CURRENT_TIMESTAMP);`,e=>e?rej(e):res()));
const run=(s,p=[])=>new Promise((res,rej)=>db.run(s,p,function(e){if(e)rej(e);else res({id:this.lastID,changes:this.changes});}));
const get=(s,p=[])=>new Promise((res,rej)=>db.get(s,p,(e,r)=>e?rej(e):res(r)));
const all=(s,p=[])=>new Promise((res,rej)=>db.all(s,p,(e,r)=>e?rej(e):res(r)));
module.exports={db,init,run,get,all};