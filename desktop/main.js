// Masaüstü kabuğu: web uygulamasını kendi penceresinde açar, böylece veri güncellemeleri kendiliğinden gelir.
const {app,BrowserWindow,shell}=require('electron');
const {url}=require('./config.json');
app.whenReady().then(()=>{
  const w=new BrowserWindow({width:1200,height:850,title:'KPSS Rehberi',icon:__dirname+'/icon.png',autoHideMenuBar:true});
  w.webContents.setWindowOpenHandler(({url:u})=>{shell.openExternal(u);return{action:'deny'}});
  w.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith(url)){e.preventDefault();shell.openExternal(u)}});
  w.loadURL(url);
});
app.on('window-all-closed',()=>app.quit());
