require("dotenv").config();
const bcrypt=require("bcryptjs"),Database=require("better-sqlite3"),path=require("path"),fs=require("fs"),crypto=require("crypto");
const username=process.env.ADMIN_USERNAME,password=process.env.ADMIN_PASSWORD;
if(!username||!password||password.length<12){console.error("Set ADMIN_USERNAME and ADMIN_PASSWORD (12+ chars) in .env");process.exit(1)}
const dir=path.join(__dirname,"data");fs.mkdirSync(dir,{recursive:true});const db=new Database(path.join(dir,"top-follow.sqlite"));
const row=db.prepare("SELECT id FROM users WHERE username=?").get(username);
(async()=>{const hash=await bcrypt.hash(password,12);if(row){db.prepare("UPDATE users SET password_hash=?,role='admin' WHERE id=?").run(hash,row.id);console.log("Existing account promoted to admin.")}else{const phone="+10000000000";const code="ADMIN"+crypto.randomBytes(3).toString("hex").toUpperCase();db.prepare("INSERT INTO users(username,phone,password_hash,phone_verified,role,referral_code) VALUES(?,?,?,1,'admin',?)").run(username,phone,hash,code);console.log("Admin created. Replace placeholder phone with your own verified number in database before using OTP recovery.")}db.close()})().catch(e=>{console.error(e);process.exit(1)});
