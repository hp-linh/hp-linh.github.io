import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import {
  getDatabase,
  ref,
  onValue,
  set,
  update,
  push,
  onChildAdded,
  serverTimestamp,
  onDisconnect,
  get,
  remove
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBtbv-xzgvzM2Hg_nLpHt7pstgUrMYviXE",
  authDomain: "t-hp-linh-github-io.firebaseapp.com",
  projectId: "t-hp-linh-github-io",
  storageBucket: "t-hp-linh-github-io.firebasestorage.app",
  messagingSenderId: "676090035223",
  appId: "1:676090035223:web:aec1a2902e7ef92df9b052",
  measurementId: "G-G8RM49CDPC",
  databaseURL: "https://t-hp-linh-github-io-default-rtdb.asia-southeast1.firebasedatabase.app"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

const colors = ['#7c6cf2','#e85d75','#3fa7d6','#4caf82','#b66bc3','#d49a45','#4a90a4','#dc7b50'];
const basicReactionEmojis = ['❤️','😂','😮','👏'];
const allReactionEmojis = ['❤️','😂','😮','👏','🔥','🎉','👍','👎','😍','🤔','😢','😡'];
const chatEmojis = [
  '😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','☺️','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','🥴','😵','🤯','🤠','🥳','🥸','😎','🤓','🧐','😕','😟','🙁','☹️','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','☠️','💩','🤡','👹','👺','👻','👽','👾','🤖','😺','😸','😹','😻','😼','😽','🙀','😿','😾',
  '👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','👍','👎','✊','👊','🤛','🤜','👏','🙌','👐','🤲','🤝','🙏','✍️','💅','🤳','💪','🦾','🦿','🦵','🦶','👂','🦻','👃','🧠','🫀','🫁','🦷','🦴','👀','👁️','👅','👄',
  '❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','💟','☮️','✝️','☪️','🕉️','☸️','✡️','🔯','🕎','☯️','☦️','🛐','⛎','♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓','🆔','⚛️','🉑','☢️','☣️',
  '🔥','✨','⭐','🌟','💫','💥','💢','💦','💨','💬','👁️‍🗨️','🗨️','🗯️','💭','💤','👋','🎉','🎊','🎈','🎁','🎀','🏆','🥇','🥈','🥉','⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱','🏓','🏸','🥅','⛳','🏹','🎣','🤿','🥊','🥋','🎽','🛹','🛼','🛷','⛸️','🥌','🎿','🏂',
  '🍇','🍈','🍉','🍊','🍋','🍌','🍍','🥭','🍎','🍏','🍐','🍑','🍒','🍓','🥝','🍅','🥥','🥑','🍆','🥔','🥕','🌽','🌶️','🥬','🥦','🧄','🧅','🥜','🌰','🍞','🥐','🥖','🥨','🥯','🥞','🧇','🧀','🍖','🍗','🥩','🥓','🍔','🍟','🍕','🌭','🥪','🌮','🌯','🥙','🧆','🥚','🍳','🥘','🍲','🥣','🥗','🍿','🧈','🧂','🥫','🍱','🍘','🍙','🍚','🍛','🍜','🍝','🍠','🍢','🍣','🍤','🍥','🥮','🍡','🥟','🥠','🥡','🦀','🦞','🦐','🦑','🦪','🍦','🍧','🍨','🍩','🍪','🎂','🍰','🧁','🥧','🍫','🍬','🍭','🍮','🍯','🍼','🥛','☕','🍵','🍶','🍾','🍷','🍸','🍹','🍺','🍻','🥂','🥃','🥤','🧋','🧃','🧉','🧊',
  '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐻‍❄️','🐨','🐯','🦁','🐮','🐷','🐽','🐸','🐵','🙈','🙉','🙊','🐒','🐔','🐧','🐦','🐤','🐣','🐥','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🪱','🐛','🦋','🐌','🐞','🪲','🪳','🦟','🪰','🦗','🕷️','🕸️','🦂','🐢','🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🪸','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🐊','🐅','🐆','🦓','🦍','🦧','🦣','🐘','🦛','🦏','🐪','🐫','🦒','🦘','🦬','🐃','🐂','🐄','🐎','🐖','🐏','🐑','🦙','🐐','🦌','🐕','🐩','🦮','🐕‍🦺','🐈','🐈‍⬛','🪶','🐓','🦃','🦤','🦚','🦜','🦢','🦩','🕊️','🐇','🦝','🦨','🦡','🦦','🦥','🐁','🐀','🐿️','🦔',
  '🌍','🌎','🌏','🌕','🌖','🌗','🌘','🌑','🌒','🌓','🌔','🌚','🌝','🌞','🪐','💫','⭐','🌟','✨','⚡','☄️','💥','🔥','🌪️','🌈','☀️','🌤️','⛅','🌥️','☁️','🌦️','🌧️','⛈️','🌩️','🌨️','❄️','☃️','⛄','🌬️','💨','💧','💦','☔','☂️','🌊','🌫️'
];
const chatStickerGroups = [
  { id: "ami", label: "Ami", stickers: [
    { id: "ami_43516", label: "ami_43516", src: "assets/stickers/ami/ami_43516.png", frames: 20 },
    { id: "ami_43517", label: "ami_43517", src: "assets/stickers/ami/ami_43517.png", frames: 25 },
    { id: "ami_43520", label: "ami_43520", src: "assets/stickers/ami/ami_43520.png", frames: 19 },
    { id: "ami_43521", label: "ami_43521", src: "assets/stickers/ami/ami_43521.png", frames: 19 },
    { id: "ami_43522", label: "ami_43522", src: "assets/stickers/ami/ami_43522.png", frames: 14 },
    { id: "ami_43523", label: "ami_43523", src: "assets/stickers/ami/ami_43523.png", frames: 14 },
    { id: "ami_43525", label: "ami_43525", src: "assets/stickers/ami/ami_43525.png", frames: 24 },
    { id: "ami_43526", label: "ami_43526", src: "assets/stickers/ami/ami_43526.png", frames: 19 },
    { id: "ami_43527", label: "ami_43527", src: "assets/stickers/ami/ami_43527.png", frames: 20 },
    { id: "ami_43528", label: "ami_43528", src: "assets/stickers/ami/ami_43528.png", frames: 16 },
    { id: "ami_43548", label: "ami_43548", src: "assets/stickers/ami/ami_43548.png", frames: 16 },
    { id: "ami_43550", label: "ami_43550", src: "assets/stickers/ami/ami_43550.png", frames: 14 },
    { id: "ami_43551", label: "ami_43551", src: "assets/stickers/ami/ami_43551.png", frames: 11 },
    { id: "ami_43554", label: "ami_43554", src: "assets/stickers/ami/ami_43554.png", frames: 6 },
    { id: "ami_43557", label: "ami_43557", src: "assets/stickers/ami/ami_43557.png", frames: 23 },
    { id: "ami_43558", label: "ami_43558", src: "assets/stickers/ami/ami_43558.png", frames: 16 },
    { id: "ami_45351", label: "ami_45351", src: "assets/stickers/ami/ami_45351.png", frames: 22 },
    { id: "ami_45384", label: "ami_45384", src: "assets/stickers/ami/ami_45384.png", frames: 10 },
    { id: "ami_45417", label: "ami_45417", src: "assets/stickers/ami/ami_45417.png", frames: 18 },
    { id: "ami_45418", label: "ami_45418", src: "assets/stickers/ami/ami_45418.png", frames: 15 },
  ] },
  { id: "bu-mat-ngao", label: "Bu M\u1eb7t Ng\u00e1o", stickers: [
    { id: "bu_mat_ngao_13b4569b6ade8380dacf", label: "bu_mat_ngao_13b4569b6ade8380dacf", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_13b4569b6ade8380dacf.png", frames: 1 },
    { id: "bu_mat_ngao_193f57106b55820bdb44", label: "bu_mat_ngao_193f57106b55820bdb44", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_193f57106b55820bdb44.png", frames: 1 },
    { id: "bu_mat_ngao_1965524a6e0f8751de1e", label: "bu_mat_ngao_1965524a6e0f8751de1e", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_1965524a6e0f8751de1e.png", frames: 1 },
    { id: "bu_mat_ngao_1a8828a714e2fdbca4f3", label: "bu_mat_ngao_1a8828a714e2fdbca4f3", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_1a8828a714e2fdbca4f3.png", frames: 1 },
    { id: "bu_mat_ngao_23516f7e533bba65e32a", label: "bu_mat_ngao_23516f7e533bba65e32a", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_23516f7e533bba65e32a.png", frames: 1 },
    { id: "bu_mat_ngao_4d0e05213964d03a8975", label: "bu_mat_ngao_4d0e05213964d03a8975", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_4d0e05213964d03a8975.png", frames: 1 },
    { id: "bu_mat_ngao_4f517c7e403ba965f02a", label: "bu_mat_ngao_4f517c7e403ba965f02a", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_4f517c7e403ba965f02a.png", frames: 1 },
    { id: "bu_mat_ngao_57f962d65e93b7cdee82", label: "bu_mat_ngao_57f962d65e93b7cdee82", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_57f962d65e93b7cdee82.png", frames: 1 },
    { id: "bu_mat_ngao_5cb6159929dcc08299cd", label: "bu_mat_ngao_5cb6159929dcc08299cd", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_5cb6159929dcc08299cd.png", frames: 1 },
    { id: "bu_mat_ngao_8658b2778e32676c3e23", label: "bu_mat_ngao_8658b2778e32676c3e23", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_8658b2778e32676c3e23.png", frames: 1 },
    { id: "bu_mat_ngao_9d03ac2c906979372078", label: "bu_mat_ngao_9d03ac2c906979372078", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_9d03ac2c906979372078.png", frames: 1 },
    { id: "bu_mat_ngao_9eb3a59c99d9708729c8", label: "bu_mat_ngao_9eb3a59c99d9708729c8", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_9eb3a59c99d9708729c8.png", frames: 1 },
    { id: "bu_mat_ngao_b155fc7ac03f2961702e", label: "bu_mat_ngao_b155fc7ac03f2961702e", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_b155fc7ac03f2961702e.png", frames: 1 },
    { id: "bu_mat_ngao_b214fd3bc17e2820716f", label: "bu_mat_ngao_b214fd3bc17e2820716f", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_b214fd3bc17e2820716f.png", frames: 1 },
    { id: "bu_mat_ngao_b3ed84c2b88751d90896", label: "bu_mat_ngao_b3ed84c2b88751d90896", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_b3ed84c2b88751d90896.png", frames: 1 },
    { id: "bu_mat_ngao_b54ff160cd25247b7d34", label: "bu_mat_ngao_b54ff160cd25247b7d34", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_b54ff160cd25247b7d34.png", frames: 1 },
    { id: "bu_mat_ngao_b5d785f8b9bd50e309ac", label: "bu_mat_ngao_b5d785f8b9bd50e309ac", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_b5d785f8b9bd50e309ac.png", frames: 1 },
    { id: "bu_mat_ngao_ba328c1db05859060049", label: "bu_mat_ngao_ba328c1db05859060049", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_ba328c1db05859060049.png", frames: 1 },
    { id: "bu_mat_ngao_cfea85c5b98050de0991", label: "bu_mat_ngao_cfea85c5b98050de0991", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_cfea85c5b98050de0991.png", frames: 1 },
    { id: "bu_mat_ngao_e485deaae2ef0bb152fe", label: "bu_mat_ngao_e485deaae2ef0bb152fe", src: "assets/stickers/bu-mat-ngao/bu_mat_ngao_e485deaae2ef0bb152fe.png", frames: 1 },
  ] },
  { id: "bu-don-tet", label: "Bu \u0110\u1ed3n T\u1ebft", stickers: [
    { id: "bu_don_tet1884c5eaf8af11f148be", label: "bu_don_tet1884c5eaf8af11f148be", src: "assets/stickers/bu-don-tet/bu_don_tet1884c5eaf8af11f148be.png", frames: 1 },
    { id: "bu_don_tet31f9e997d4d23d8c64c3", label: "bu_don_tet31f9e997d4d23d8c64c3", src: "assets/stickers/bu-don-tet/bu_don_tet31f9e997d4d23d8c64c3.png", frames: 1 },
    { id: "bu_don_tet6650b23e8f7b66253f6a", label: "bu_don_tet6650b23e8f7b66253f6a", src: "assets/stickers/bu-don-tet/bu_don_tet6650b23e8f7b66253f6a.png", frames: 1 },
    { id: "bu_don_tet7212a87c95397c672528", label: "bu_don_tet7212a87c95397c672528", src: "assets/stickers/bu-don-tet/bu_don_tet7212a87c95397c672528.png", frames: 1 },
    { id: "bu_don_tet7794b5fa88bf61e138ae", label: "bu_don_tet7794b5fa88bf61e138ae", src: "assets/stickers/bu-don-tet/bu_don_tet7794b5fa88bf61e138ae.png", frames: 1 },
    { id: "bu_don_tet8f10507e6d3b8465dd2a", label: "bu_don_tet8f10507e6d3b8465dd2a", src: "assets/stickers/bu-don-tet/bu_don_tet8f10507e6d3b8465dd2a.png", frames: 1 },
    { id: "bu_don_tet98275e49630c8a52d31d", label: "bu_don_tet98275e49630c8a52d31d", src: "assets/stickers/bu-don-tet/bu_don_tet98275e49630c8a52d31d.png", frames: 1 },
    { id: "bu_don_teta643782d4568ac36f579", label: "bu_don_teta643782d4568ac36f579", src: "assets/stickers/bu-don-tet/bu_don_teta643782d4568ac36f579.png", frames: 1 },
    { id: "bu_don_tetb79570fb4dbea4e0fdaf", label: "bu_don_tetb79570fb4dbea4e0fdaf", src: "assets/stickers/bu-don-tet/bu_don_tetb79570fb4dbea4e0fdaf.png", frames: 1 },
    { id: "bu_don_tetbd0c64625927b079e936", label: "bu_don_tetbd0c64625927b079e936", src: "assets/stickers/bu-don-tet/bu_don_tetbd0c64625927b079e936.png", frames: 1 },
    { id: "bu_don_tetc845132b2e6ec7309e7f", label: "bu_don_tetc845132b2e6ec7309e7f", src: "assets/stickers/bu-don-tet/bu_don_tetc845132b2e6ec7309e7f.png", frames: 1 },
    { id: "bu_don_tetcbd01ebe23fbcaa593ea", label: "bu_don_tetcbd01ebe23fbcaa593ea", src: "assets/stickers/bu-don-tet/bu_don_tetcbd01ebe23fbcaa593ea.png", frames: 1 },
    { id: "bu_don_tetceec12822fc7c6999fd6", label: "bu_don_tetceec12822fc7c6999fd6", src: "assets/stickers/bu-don-tet/bu_don_tetceec12822fc7c6999fd6.png", frames: 1 },
    { id: "bu_don_teteb9b28f515b0fceea5a1", label: "bu_don_teteb9b28f515b0fceea5a1", src: "assets/stickers/bu-don-tet/bu_don_teteb9b28f515b0fceea5a1.png", frames: 1 },
    { id: "bu_don_tetf38733e90eace7f2bebd", label: "bu_don_tetf38733e90eace7f2bebd", src: "assets/stickers/bu-don-tet/bu_don_tetf38733e90eace7f2bebd.png", frames: 1 },
    { id: "bu_don_tetf5f7349909dce082b9cd", label: "bu_don_tetf5f7349909dce082b9cd", src: "assets/stickers/bu-don-tet/bu_don_tetf5f7349909dce082b9cd.png", frames: 1 },
  ] },
  { id: "cocomong", label: "Cocomong", stickers: [
    { id: "cocomong_27179", label: "cocomong_27179", src: "assets/stickers/cocomong/cocomong_27179.png", frames: 11 },
    { id: "cocomong_27180", label: "cocomong_27180", src: "assets/stickers/cocomong/cocomong_27180.png", frames: 7 },
    { id: "cocomong_27181", label: "cocomong_27181", src: "assets/stickers/cocomong/cocomong_27181.png", frames: 7 },
    { id: "cocomong_27182", label: "cocomong_27182", src: "assets/stickers/cocomong/cocomong_27182.png", frames: 15 },
    { id: "cocomong_27183", label: "cocomong_27183", src: "assets/stickers/cocomong/cocomong_27183.png", frames: 12 },
    { id: "cocomong_27184", label: "cocomong_27184", src: "assets/stickers/cocomong/cocomong_27184.png", frames: 12 },
    { id: "cocomong_27185", label: "cocomong_27185", src: "assets/stickers/cocomong/cocomong_27185.png", frames: 7 },
    { id: "cocomong_27186", label: "cocomong_27186", src: "assets/stickers/cocomong/cocomong_27186.png", frames: 8 },
    { id: "cocomong_27187", label: "cocomong_27187", src: "assets/stickers/cocomong/cocomong_27187.png", frames: 3 },
    { id: "cocomong_27188", label: "cocomong_27188", src: "assets/stickers/cocomong/cocomong_27188.png", frames: 14 },
    { id: "cocomong_27189", label: "cocomong_27189", src: "assets/stickers/cocomong/cocomong_27189.png", frames: 9 },
    { id: "cocomong_27190", label: "cocomong_27190", src: "assets/stickers/cocomong/cocomong_27190.png", frames: 4 },
    { id: "cocomong_27191", label: "cocomong_27191", src: "assets/stickers/cocomong/cocomong_27191.png", frames: 13 },
    { id: "cocomong_27192", label: "cocomong_27192", src: "assets/stickers/cocomong/cocomong_27192.png", frames: 4 },
    { id: "cocomong_27193", label: "cocomong_27193", src: "assets/stickers/cocomong/cocomong_27193.png", frames: 9 },
    { id: "cocomong_27194", label: "cocomong_27194", src: "assets/stickers/cocomong/cocomong_27194.png", frames: 14 },
  ] },
  { id: "cot-song-zookiz", label: "C\u1ed9t S\u1ed1ng ZOOKiZ", stickers: [
    { id: "cot_song_zookiz_48095", label: "cot_song_zookiz_48095", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48095.png", frames: 26 },
    { id: "cot_song_zookiz_48096", label: "cot_song_zookiz_48096", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48096.png", frames: 21 },
    { id: "cot_song_zookiz_48097", label: "cot_song_zookiz_48097", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48097.png", frames: 6 },
    { id: "cot_song_zookiz_48098", label: "cot_song_zookiz_48098", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48098.png", frames: 29 },
    { id: "cot_song_zookiz_48099", label: "cot_song_zookiz_48099", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48099.png", frames: 29 },
    { id: "cot_song_zookiz_48100", label: "cot_song_zookiz_48100", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48100.png", frames: 29 },
    { id: "cot_song_zookiz_48101", label: "cot_song_zookiz_48101", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48101.png", frames: 20 },
    { id: "cot_song_zookiz_48102", label: "cot_song_zookiz_48102", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48102.png", frames: 4 },
    { id: "cot_song_zookiz_48103", label: "cot_song_zookiz_48103", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48103.png", frames: 8 },
    { id: "cot_song_zookiz_48104", label: "cot_song_zookiz_48104", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48104.png", frames: 24 },
    { id: "cot_song_zookiz_48105", label: "cot_song_zookiz_48105", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48105.png", frames: 35 },
    { id: "cot_song_zookiz_48106", label: "cot_song_zookiz_48106", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48106.png", frames: 24 },
    { id: "cot_song_zookiz_48107", label: "cot_song_zookiz_48107", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48107.png", frames: 20 },
    { id: "cot_song_zookiz_48108", label: "cot_song_zookiz_48108", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48108.png", frames: 25 },
    { id: "cot_song_zookiz_48109", label: "cot_song_zookiz_48109", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48109.png", frames: 39 },
    { id: "cot_song_zookiz_48110", label: "cot_song_zookiz_48110", src: "assets/stickers/cot-song-zookiz/cot_song_zookiz_48110.png", frames: 29 },
  ] },
  { id: "crazy-frog", label: "Crazy Frog", stickers: [
    { id: "crazy_frog_33781", label: "crazy_frog_33781", src: "assets/stickers/crazy-frog/crazy_frog_33781.png", frames: 5 },
    { id: "crazy_frog_33782", label: "crazy_frog_33782", src: "assets/stickers/crazy-frog/crazy_frog_33782.png", frames: 6 },
    { id: "crazy_frog_33783", label: "crazy_frog_33783", src: "assets/stickers/crazy-frog/crazy_frog_33783.png", frames: 4 },
    { id: "crazy_frog_33784", label: "crazy_frog_33784", src: "assets/stickers/crazy-frog/crazy_frog_33784.png", frames: 7 },
    { id: "crazy_frog_33785", label: "crazy_frog_33785", src: "assets/stickers/crazy-frog/crazy_frog_33785.png", frames: 4 },
    { id: "crazy_frog_33786", label: "crazy_frog_33786", src: "assets/stickers/crazy-frog/crazy_frog_33786.png", frames: 6 },
    { id: "crazy_frog_33787", label: "crazy_frog_33787", src: "assets/stickers/crazy-frog/crazy_frog_33787.png", frames: 9 },
    { id: "crazy_frog_33788", label: "crazy_frog_33788", src: "assets/stickers/crazy-frog/crazy_frog_33788.png", frames: 5 },
    { id: "crazy_frog_33789", label: "crazy_frog_33789", src: "assets/stickers/crazy-frog/crazy_frog_33789.png", frames: 6 },
    { id: "crazy_frog_33790", label: "crazy_frog_33790", src: "assets/stickers/crazy-frog/crazy_frog_33790.png", frames: 6 },
    { id: "crazy_frog_33791", label: "crazy_frog_33791", src: "assets/stickers/crazy-frog/crazy_frog_33791.png", frames: 8 },
  ] },
  { id: "gau-dut-canh-cut", label: "G\u1ea5u \u0110\u1ee5t & C\u00e1nh C\u1ee5t", stickers: [
    { id: "gau_dut_canh_cut04d4838dbfc856960fd9", label: "gau_dut_canh_cut04d4838dbfc856960fd9", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut04d4838dbfc856960fd9.png", frames: 1 },
    { id: "gau_dut_canh_cut055c8805b4405d1e0451", label: "gau_dut_canh_cut055c8805b4405d1e0451", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut055c8805b4405d1e0451.png", frames: 1 },
    { id: "gau_dut_canh_cut12319168ad2d44731d3c", label: "gau_dut_canh_cut12319168ad2d44731d3c", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut12319168ad2d44731d3c.png", frames: 1 },
    { id: "gau_dut_canh_cut307ab2238e6667383e77", label: "gau_dut_canh_cut307ab2238e6667383e77", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut307ab2238e6667383e77.png", frames: 1 },
    { id: "gau_dut_canh_cut3394bacd86886fd63699", label: "gau_dut_canh_cut3394bacd86886fd63699", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut3394bacd86886fd63699.png", frames: 1 },
    { id: "gau_dut_canh_cut5103df5ae31f0a41530e", label: "gau_dut_canh_cut5103df5ae31f0a41530e", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut5103df5ae31f0a41530e.png", frames: 1 },
    { id: "gau_dut_canh_cut57bfd8e6e4a30dfd54b2", label: "gau_dut_canh_cut57bfd8e6e4a30dfd54b2", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut57bfd8e6e4a30dfd54b2.png", frames: 1 },
    { id: "gau_dut_canh_cut60e3e5bad9ff30a169ee", label: "gau_dut_canh_cut60e3e5bad9ff30a169ee", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut60e3e5bad9ff30a169ee.png", frames: 1 },
    { id: "gau_dut_canh_cut74ebffb2c3f72aa973e6", label: "gau_dut_canh_cut74ebffb2c3f72aa973e6", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut74ebffb2c3f72aa973e6.png", frames: 1 },
    { id: "gau_dut_canh_cut88fc02a53ee0d7be8ef1", label: "gau_dut_canh_cut88fc02a53ee0d7be8ef1", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cut88fc02a53ee0d7be8ef1.png", frames: 1 },
    { id: "gau_dut_canh_cutb9c53f9c03d9ea87b3c8", label: "gau_dut_canh_cutb9c53f9c03d9ea87b3c8", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cutb9c53f9c03d9ea87b3c8.png", frames: 1 },
    { id: "gau_dut_canh_cutbfbb23e21fa7f6f9afb6", label: "gau_dut_canh_cutbfbb23e21fa7f6f9afb6", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cutbfbb23e21fa7f6f9afb6.png", frames: 1 },
    { id: "gau_dut_canh_cutc1f340aa7cef95b1ccfe", label: "gau_dut_canh_cutc1f340aa7cef95b1ccfe", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cutc1f340aa7cef95b1ccfe.png", frames: 1 },
    { id: "gau_dut_canh_cutcdf04da971ec98b2c1fd", label: "gau_dut_canh_cutcdf04da971ec98b2c1fd", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cutcdf04da971ec98b2c1fd.png", frames: 1 },
    { id: "gau_dut_canh_cutf042781b445ead00f44f", label: "gau_dut_canh_cutf042781b445ead00f44f", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cutf042781b445ead00f44f.png", frames: 1 },
    { id: "gau_dut_canh_cutf6f272ab4eeea7b0feff", label: "gau_dut_canh_cutf6f272ab4eeea7b0feff", src: "assets/stickers/gau-dut-canh-cut/gau_dut_canh_cutf6f272ab4eeea7b0feff.png", frames: 1 },
  ] },
  { id: "ho-beo-hang-ngay", label: "H\u1ed5 B\u00e9o H\u1eb1ng Ng\u00e0y", stickers: [
    { id: "ho_beo_hang_ngay_01_49774", label: "ho_beo_hang_ngay_01_49774", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49774.png", frames: 49 },
    { id: "ho_beo_hang_ngay_01_49775", label: "ho_beo_hang_ngay_01_49775", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49775.png", frames: 24 },
    { id: "ho_beo_hang_ngay_01_49776", label: "ho_beo_hang_ngay_01_49776", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49776.png", frames: 24 },
    { id: "ho_beo_hang_ngay_01_49777", label: "ho_beo_hang_ngay_01_49777", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49777.png", frames: 12 },
    { id: "ho_beo_hang_ngay_01_49778", label: "ho_beo_hang_ngay_01_49778", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49778.png", frames: 48 },
    { id: "ho_beo_hang_ngay_01_49779", label: "ho_beo_hang_ngay_01_49779", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49779.png", frames: 48 },
    { id: "ho_beo_hang_ngay_01_49780", label: "ho_beo_hang_ngay_01_49780", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49780.png", frames: 48 },
    { id: "ho_beo_hang_ngay_01_49781", label: "ho_beo_hang_ngay_01_49781", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49781.png", frames: 48 },
    { id: "ho_beo_hang_ngay_01_49782", label: "ho_beo_hang_ngay_01_49782", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49782.png", frames: 48 },
    { id: "ho_beo_hang_ngay_01_49783", label: "ho_beo_hang_ngay_01_49783", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49783.png", frames: 24 },
    { id: "ho_beo_hang_ngay_01_49784", label: "ho_beo_hang_ngay_01_49784", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49784.png", frames: 24 },
    { id: "ho_beo_hang_ngay_01_49785", label: "ho_beo_hang_ngay_01_49785", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49785.png", frames: 48 },
    { id: "ho_beo_hang_ngay_01_49786", label: "ho_beo_hang_ngay_01_49786", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49786.png", frames: 43 },
    { id: "ho_beo_hang_ngay_01_49787", label: "ho_beo_hang_ngay_01_49787", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49787.png", frames: 26 },
    { id: "ho_beo_hang_ngay_01_49788", label: "ho_beo_hang_ngay_01_49788", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49788.png", frames: 25 },
    { id: "ho_beo_hang_ngay_01_49789", label: "ho_beo_hang_ngay_01_49789", src: "assets/stickers/ho-beo-hang-ngay/ho_beo_hang_ngay_01_49789.png", frames: 49 },
  ] },
  { id: "hoang-thuong-meo", label: "Ho\u00e0ng Th\u01b0\u1ee3ng M\u00e8o", stickers: [
    { id: "hoang_thuong_meo_31795", label: "hoang_thuong_meo_31795", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31795.png", frames: 14 },
    { id: "hoang_thuong_meo_31796", label: "hoang_thuong_meo_31796", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31796.png", frames: 16 },
    { id: "hoang_thuong_meo_31797", label: "hoang_thuong_meo_31797", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31797.png", frames: 16 },
    { id: "hoang_thuong_meo_31798", label: "hoang_thuong_meo_31798", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31798.png", frames: 17 },
    { id: "hoang_thuong_meo_31799", label: "hoang_thuong_meo_31799", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31799.png", frames: 12 },
    { id: "hoang_thuong_meo_31800", label: "hoang_thuong_meo_31800", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31800.png", frames: 12 },
    { id: "hoang_thuong_meo_31801", label: "hoang_thuong_meo_31801", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31801.png", frames: 18 },
    { id: "hoang_thuong_meo_31802", label: "hoang_thuong_meo_31802", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31802.png", frames: 18 },
    { id: "hoang_thuong_meo_31803", label: "hoang_thuong_meo_31803", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31803.png", frames: 16 },
    { id: "hoang_thuong_meo_31804", label: "hoang_thuong_meo_31804", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31804.png", frames: 12 },
    { id: "hoang_thuong_meo_31805", label: "hoang_thuong_meo_31805", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31805.png", frames: 24 },
    { id: "hoang_thuong_meo_31806", label: "hoang_thuong_meo_31806", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31806.png", frames: 11 },
    { id: "hoang_thuong_meo_31807", label: "hoang_thuong_meo_31807", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31807.png", frames: 14 },
    { id: "hoang_thuong_meo_31808", label: "hoang_thuong_meo_31808", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31808.png", frames: 16 },
    { id: "hoang_thuong_meo_31809", label: "hoang_thuong_meo_31809", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31809.png", frames: 17 },
    { id: "hoang_thuong_meo_31810", label: "hoang_thuong_meo_31810", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31810.png", frames: 8 },
    { id: "hoang_thuong_meo_31811", label: "hoang_thuong_meo_31811", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31811.png", frames: 20 },
    { id: "hoang_thuong_meo_31812", label: "hoang_thuong_meo_31812", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31812.png", frames: 6 },
    { id: "hoang_thuong_meo_31813", label: "hoang_thuong_meo_31813", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31813.png", frames: 12 },
    { id: "hoang_thuong_meo_31814", label: "hoang_thuong_meo_31814", src: "assets/stickers/hoang-thuong-meo/hoang_thuong_meo_31814.png", frames: 12 },
  ] },
  { id: "kim-yim-nong-nay", label: "Kim & Yim N\u00f3ng N\u1ea3y", stickers: [
    { id: "kim_yim_nong_nay_46668", label: "kim_yim_nong_nay_46668", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46668.png", frames: 8 },
    { id: "kim_yim_nong_nay_46669", label: "kim_yim_nong_nay_46669", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46669.png", frames: 12 },
    { id: "kim_yim_nong_nay_46671", label: "kim_yim_nong_nay_46671", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46671.png", frames: 9 },
    { id: "kim_yim_nong_nay_46672", label: "kim_yim_nong_nay_46672", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46672.png", frames: 10 },
    { id: "kim_yim_nong_nay_46673", label: "kim_yim_nong_nay_46673", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46673.png", frames: 13 },
    { id: "kim_yim_nong_nay_46674", label: "kim_yim_nong_nay_46674", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46674.png", frames: 5 },
    { id: "kim_yim_nong_nay_46675", label: "kim_yim_nong_nay_46675", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46675.png", frames: 13 },
    { id: "kim_yim_nong_nay_46676", label: "kim_yim_nong_nay_46676", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46676.png", frames: 12 },
    { id: "kim_yim_nong_nay_46677", label: "kim_yim_nong_nay_46677", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46677.png", frames: 15 },
    { id: "kim_yim_nong_nay_46678", label: "kim_yim_nong_nay_46678", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46678.png", frames: 15 },
    { id: "kim_yim_nong_nay_46679", label: "kim_yim_nong_nay_46679", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46679.png", frames: 15 },
    { id: "kim_yim_nong_nay_46680", label: "kim_yim_nong_nay_46680", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46680.png", frames: 8 },
    { id: "kim_yim_nong_nay_46681", label: "kim_yim_nong_nay_46681", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46681.png", frames: 8 },
    { id: "kim_yim_nong_nay_46682", label: "kim_yim_nong_nay_46682", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46682.png", frames: 10 },
    { id: "kim_yim_nong_nay_46683", label: "kim_yim_nong_nay_46683", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46683.png", frames: 6 },
    { id: "kim_yim_nong_nay_46684", label: "kim_yim_nong_nay_46684", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46684.png", frames: 10 },
    { id: "kim_yim_nong_nay_46685", label: "kim_yim_nong_nay_46685", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46685.png", frames: 14 },
    { id: "kim_yim_nong_nay_46686", label: "kim_yim_nong_nay_46686", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46686.png", frames: 8 },
    { id: "kim_yim_nong_nay_46687", label: "kim_yim_nong_nay_46687", src: "assets/stickers/kim-yim-nong-nay/kim_yim_nong_nay_46687.png", frames: 15 },
  ] },
  { id: "khu-vuon-tren-may", label: "Khu V\u01b0\u1eddn Tr\u00ean M\u00e2y", stickers: [
    { id: "khu_vuon_tren_may_1_1087", label: "khu_vuon_tren_may_1_1087", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1087.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1088", label: "khu_vuon_tren_may_1_1088", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1088.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1089", label: "khu_vuon_tren_may_1_1089", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1089.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1090", label: "khu_vuon_tren_may_1_1090", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1090.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1091", label: "khu_vuon_tren_may_1_1091", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1091.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1092", label: "khu_vuon_tren_may_1_1092", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1092.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1093", label: "khu_vuon_tren_may_1_1093", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1093.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1094", label: "khu_vuon_tren_may_1_1094", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1094.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1095", label: "khu_vuon_tren_may_1_1095", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1095.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1096", label: "khu_vuon_tren_may_1_1096", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1096.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1097", label: "khu_vuon_tren_may_1_1097", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1097.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1098", label: "khu_vuon_tren_may_1_1098", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1098.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1099", label: "khu_vuon_tren_may_1_1099", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1099.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1100", label: "khu_vuon_tren_may_1_1100", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1100.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1101", label: "khu_vuon_tren_may_1_1101", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1101.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1102", label: "khu_vuon_tren_may_1_1102", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1102.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1103", label: "khu_vuon_tren_may_1_1103", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1103.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1104", label: "khu_vuon_tren_may_1_1104", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1104.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1105", label: "khu_vuon_tren_may_1_1105", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1105.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1106", label: "khu_vuon_tren_may_1_1106", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1106.png", frames: 4 },
    { id: "khu_vuon_tren_may_1_1107", label: "khu_vuon_tren_may_1_1107", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1107.png", frames: 5 },
    { id: "khu_vuon_tren_may_1_1108", label: "khu_vuon_tren_may_1_1108", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1108.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1109", label: "khu_vuon_tren_may_1_1109", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1109.png", frames: 4 },
    { id: "khu_vuon_tren_may_1_1110", label: "khu_vuon_tren_may_1_1110", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1110.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1111", label: "khu_vuon_tren_may_1_1111", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1111.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1112", label: "khu_vuon_tren_may_1_1112", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1112.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1113", label: "khu_vuon_tren_may_1_1113", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1113.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1114", label: "khu_vuon_tren_may_1_1114", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1114.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1115", label: "khu_vuon_tren_may_1_1115", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1115.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1116", label: "khu_vuon_tren_may_1_1116", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1116.png", frames: 4 },
    { id: "khu_vuon_tren_may_1_1117", label: "khu_vuon_tren_may_1_1117", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1117.png", frames: 3 },
    { id: "khu_vuon_tren_may_1_1118", label: "khu_vuon_tren_may_1_1118", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1118.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1175", label: "khu_vuon_tren_may_1_1175", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1175.png", frames: 2 },
    { id: "khu_vuon_tren_may_1_1176", label: "khu_vuon_tren_may_1_1176", src: "assets/stickers/khu-vuon-tren-may/khu_vuon_tren_may_1_1176.png", frames: 2 },
  ] },
  { id: "luci-daisy", label: "Luci & Daisy", stickers: [
    { id: "luci_daisy_1", label: "luci_daisy_1", src: "assets/stickers/luci-daisy/luci_daisy_1.png", frames: 1 },
    { id: "luci_daisy_155aeafad6bf3fe166ae", label: "luci_daisy_155aeafad6bf3fe166ae", src: "assets/stickers/luci-daisy/luci_daisy_155aeafad6bf3fe166ae.png", frames: 1 },
    { id: "luci_daisy_4045afe593a07afe23b1", label: "luci_daisy_4045afe593a07afe23b1", src: "assets/stickers/luci-daisy/luci_daisy_4045afe593a07afe23b1.png", frames: 1 },
    { id: "luci_daisy_4b8dac2d906879362079", label: "luci_daisy_4b8dac2d906879362079", src: "assets/stickers/luci-daisy/luci_daisy_4b8dac2d906879362079.png", frames: 1 },
    { id: "luci_daisy_5957b5f789b260ec39a3", label: "luci_daisy_5957b5f789b260ec39a3", src: "assets/stickers/luci-daisy/luci_daisy_5957b5f789b260ec39a3.png", frames: 1 },
    { id: "luci_daisy_5fbfa11f9d5a74042d4b", label: "luci_daisy_5fbfa11f9d5a74042d4b", src: "assets/stickers/luci-daisy/luci_daisy_5fbfa11f9d5a74042d4b.png", frames: 1 },
    { id: "luci_daisy_707b88dbb49e5dc0048f", label: "luci_daisy_707b88dbb49e5dc0048f", src: "assets/stickers/luci-daisy/luci_daisy_707b88dbb49e5dc0048f.png", frames: 1 },
    { id: "luci_daisy_71819421a864413a1875", label: "luci_daisy_71819421a864413a1875", src: "assets/stickers/luci-daisy/luci_daisy_71819421a864413a1875.png", frames: 1 },
    { id: "luci_daisy_8c1870b84cfda5a3fcec", label: "luci_daisy_8c1870b84cfda5a3fcec", src: "assets/stickers/luci-daisy/luci_daisy_8c1870b84cfda5a3fcec.png", frames: 1 },
    { id: "luci_daisy_954971e94daca4f2fdbd", label: "luci_daisy_954971e94daca4f2fdbd", src: "assets/stickers/luci-daisy/luci_daisy_954971e94daca4f2fdbd.png", frames: 1 },
    { id: "luci_daisy_970845a879ed90b3c9fc", label: "luci_daisy_970845a879ed90b3c9fc", src: "assets/stickers/luci-daisy/luci_daisy_970845a879ed90b3c9fc.png", frames: 1 },
    { id: "luci_daisy_9bb876184a5da303fa4c", label: "luci_daisy_9bb876184a5da303fa4c", src: "assets/stickers/luci-daisy/luci_daisy_9bb876184a5da303fa4c.png", frames: 1 },
    { id: "luci_daisy_a2d672764e33a76dfe22", label: "luci_daisy_a2d672764e33a76dfe22", src: "assets/stickers/luci-daisy/luci_daisy_a2d672764e33a76dfe22.png", frames: 1 },
    { id: "luci_daisy_b3c7586764228d7cd433", label: "luci_daisy_b3c7586764228d7cd433", src: "assets/stickers/luci-daisy/luci_daisy_b3c7586764228d7cd433.png", frames: 1 },
    { id: "luci_daisy_bff36c535016b948e007", label: "luci_daisy_bff36c535016b948e007", src: "assets/stickers/luci-daisy/luci_daisy_bff36c535016b948e007.png", frames: 1 },
    { id: "luci_daisy_c42327831bc6f298abd7", label: "luci_daisy_c42327831bc6f298abd7", src: "assets/stickers/luci-daisy/luci_daisy_c42327831bc6f298abd7.png", frames: 1 },
    { id: "luci_daisy_d38832280e6de733be7c", label: "luci_daisy_d38832280e6de733be7c", src: "assets/stickers/luci-daisy/luci_daisy_d38832280e6de733be7c.png", frames: 1 },
    { id: "luci_daisy_d43032900ed5e78bbec4", label: "luci_daisy_d43032900ed5e78bbec4", src: "assets/stickers/luci-daisy/luci_daisy_d43032900ed5e78bbec4.png", frames: 1 },
    { id: "luci_daisy_dada337a0f3fe661bf2e", label: "luci_daisy_dada337a0f3fe661bf2e", src: "assets/stickers/luci-daisy/luci_daisy_dada337a0f3fe661bf2e.png", frames: 1 },
    { id: "luci_daisy_dbc53b650720ee7eb731", label: "luci_daisy_dbc53b650720ee7eb731", src: "assets/stickers/luci-daisy/luci_daisy_dbc53b650720ee7eb731.png", frames: 1 },
    { id: "luci_daisy_ddae370e0b4be215bb5a", label: "luci_daisy_ddae370e0b4be215bb5a", src: "assets/stickers/luci-daisy/luci_daisy_ddae370e0b4be215bb5a.png", frames: 1 },
    { id: "luci_daisy_e3af0b0f374ade14875b", label: "luci_daisy_e3af0b0f374ade14875b", src: "assets/stickers/luci-daisy/luci_daisy_e3af0b0f374ade14875b.png", frames: 1 },
    { id: "luci_daisy_e54734e708a2e1fcb8b3", label: "luci_daisy_e54734e708a2e1fcb8b3", src: "assets/stickers/luci-daisy/luci_daisy_e54734e708a2e1fcb8b3.png", frames: 1 },
    { id: "luci_daisy_e90d14ad28e8c1b698f9", label: "luci_daisy_e90d14ad28e8c1b698f9", src: "assets/stickers/luci-daisy/luci_daisy_e90d14ad28e8c1b698f9.png", frames: 1 },
    { id: "luci_daisy_ea5c04fc38b9d1e788a8", label: "luci_daisy_ea5c04fc38b9d1e788a8", src: "assets/stickers/luci-daisy/luci_daisy_ea5c04fc38b9d1e788a8.png", frames: 1 },
    { id: "luci_daisy_f9221b8227c7ce9997d6", label: "luci_daisy_f9221b8227c7ce9997d6", src: "assets/stickers/luci-daisy/luci_daisy_f9221b8227c7ce9997d6.png", frames: 1 },
  ] },
  { id: "meo-meo-meo", label: "M\u00e8o M\u00e8o M\u00e8o", stickers: [
    { id: "meo_meo_meo_02a304fe38bbd1e588aa", label: "meo_meo_meo_02a304fe38bbd1e588aa", src: "assets/stickers/meo-meo-meo/meo_meo_meo_02a304fe38bbd1e588aa.png", frames: 1 },
    { id: "meo_meo_meo_0412f74fcb0a22547b1b", label: "meo_meo_meo_0412f74fcb0a22547b1b", src: "assets/stickers/meo-meo-meo/meo_meo_meo_0412f74fcb0a22547b1b.png", frames: 1 },
    { id: "meo_meo_meo_0ba202ff3ebad7e48eab", label: "meo_meo_meo_0ba202ff3ebad7e48eab", src: "assets/stickers/meo-meo-meo/meo_meo_meo_0ba202ff3ebad7e48eab.png", frames: 1 },
    { id: "meo_meo_meo_1", label: "meo_meo_meo_1", src: "assets/stickers/meo-meo-meo/meo_meo_meo_1.png", frames: 1 },
    { id: "meo_meo_meo_10f31cae20ebc9b590fa", label: "meo_meo_meo_10f31cae20ebc9b590fa", src: "assets/stickers/meo-meo-meo/meo_meo_meo_10f31cae20ebc9b590fa.png", frames: 1 },
    { id: "meo_meo_meo_2a80dedde2980bc65289", label: "meo_meo_meo_2a80dedde2980bc65289", src: "assets/stickers/meo-meo-meo/meo_meo_meo_2a80dedde2980bc65289.png", frames: 1 },
    { id: "meo_meo_meo_3ae639bb05feeca0b5ef", label: "meo_meo_meo_3ae639bb05feeca0b5ef", src: "assets/stickers/meo-meo-meo/meo_meo_meo_3ae639bb05feeca0b5ef.png", frames: 1 },
    { id: "meo_meo_meo_3e57c80af44f1d11445e", label: "meo_meo_meo_3e57c80af44f1d11445e", src: "assets/stickers/meo-meo-meo/meo_meo_meo_3e57c80af44f1d11445e.png", frames: 1 },
    { id: "meo_meo_meo_3f3a31670d22e47cbd33", label: "meo_meo_meo_3f3a31670d22e47cbd33", src: "assets/stickers/meo-meo-meo/meo_meo_meo_3f3a31670d22e47cbd33.png", frames: 1 },
    { id: "meo_meo_meo_4d16bd4b810e6850311f", label: "meo_meo_meo_4d16bd4b810e6850311f", src: "assets/stickers/meo-meo-meo/meo_meo_meo_4d16bd4b810e6850311f.png", frames: 1 },
    { id: "meo_meo_meo_5046aa1b965e7f00264f", label: "meo_meo_meo_5046aa1b965e7f00264f", src: "assets/stickers/meo-meo-meo/meo_meo_meo_5046aa1b965e7f00264f.png", frames: 1 },
    { id: "meo_meo_meo_51045c59601c8942d00d", label: "meo_meo_meo_51045c59601c8942d00d", src: "assets/stickers/meo-meo-meo/meo_meo_meo_51045c59601c8942d00d.png", frames: 1 },
    { id: "meo_meo_meo_533c586164248d7ad435", label: "meo_meo_meo_533c586164248d7ad435", src: "assets/stickers/meo-meo-meo/meo_meo_meo_533c586164248d7ad435.png", frames: 1 },
    { id: "meo_meo_meo_5a3f5b6267278e79d736", label: "meo_meo_meo_5a3f5b6267278e79d736", src: "assets/stickers/meo-meo-meo/meo_meo_meo_5a3f5b6267278e79d736.png", frames: 1 },
    { id: "meo_meo_meo_66ca9d97a1d2488c11c3", label: "meo_meo_meo_66ca9d97a1d2488c11c3", src: "assets/stickers/meo-meo-meo/meo_meo_meo_66ca9d97a1d2488c11c3.png", frames: 1 },
    { id: "meo_meo_meo_8a1a73474f02a65cff13", label: "meo_meo_meo_8a1a73474f02a65cff13", src: "assets/stickers/meo-meo-meo/meo_meo_meo_8a1a73474f02a65cff13.png", frames: 1 },
    { id: "meo_meo_meo_9270952da96840361979", label: "meo_meo_meo_9270952da96840361979", src: "assets/stickers/meo-meo-meo/meo_meo_meo_9270952da96840361979.png", frames: 1 },
    { id: "meo_meo_meo_9703975eab1b42451b0a", label: "meo_meo_meo_9703975eab1b42451b0a", src: "assets/stickers/meo-meo-meo/meo_meo_meo_9703975eab1b42451b0a.png", frames: 1 },
    { id: "meo_meo_meo_9f8c6dd15194b8cae185", label: "meo_meo_meo_9f8c6dd15194b8cae185", src: "assets/stickers/meo-meo-meo/meo_meo_meo_9f8c6dd15194b8cae185.png", frames: 1 },
    { id: "meo_meo_meo_b2e34abe76fb9fa5c6ea", label: "meo_meo_meo_b2e34abe76fb9fa5c6ea", src: "assets/stickers/meo-meo-meo/meo_meo_meo_b2e34abe76fb9fa5c6ea.png", frames: 1 },
    { id: "meo_meo_meo_b37546287a6d9333ca7c", label: "meo_meo_meo_b37546287a6d9333ca7c", src: "assets/stickers/meo-meo-meo/meo_meo_meo_b37546287a6d9333ca7c.png", frames: 1 },
    { id: "meo_meo_meo_bce9b9b485f16caf35e0", label: "meo_meo_meo_bce9b9b485f16caf35e0", src: "assets/stickers/meo-meo-meo/meo_meo_meo_bce9b9b485f16caf35e0.png", frames: 1 },
    { id: "meo_meo_meo_c3f934a408e1e1bfb8f0", label: "meo_meo_meo_c3f934a408e1e1bfb8f0", src: "assets/stickers/meo-meo-meo/meo_meo_meo_c3f934a408e1e1bfb8f0.png", frames: 1 },
    { id: "meo_meo_meo_cfd53e8802cdeb93b2dc", label: "meo_meo_meo_cfd53e8802cdeb93b2dc", src: "assets/stickers/meo-meo-meo/meo_meo_meo_cfd53e8802cdeb93b2dc.png", frames: 1 },
    { id: "meo_meo_meo_d977dd2ae16f0831517e", label: "meo_meo_meo_d977dd2ae16f0831517e", src: "assets/stickers/meo-meo-meo/meo_meo_meo_d977dd2ae16f0831517e.png", frames: 1 },
    { id: "meo_meo_meo_dcf5d3a8efed06b35ffc", label: "meo_meo_meo_dcf5d3a8efed06b35ffc", src: "assets/stickers/meo-meo-meo/meo_meo_meo_dcf5d3a8efed06b35ffc.png", frames: 1 },
    { id: "meo_meo_meo_dfd6d78bebce02905bdf", label: "meo_meo_meo_dfd6d78bebce02905bdf", src: "assets/stickers/meo-meo-meo/meo_meo_meo_dfd6d78bebce02905bdf.png", frames: 1 },
    { id: "meo_meo_meo_eb49e914d5513c0f6540", label: "meo_meo_meo_eb49e914d5513c0f6540", src: "assets/stickers/meo-meo-meo/meo_meo_meo_eb49e914d5513c0f6540.png", frames: 1 },
    { id: "meo_meo_meo_fccff692cad723897ac6", label: "meo_meo_meo_fccff692cad723897ac6", src: "assets/stickers/meo-meo-meo/meo_meo_meo_fccff692cad723897ac6.png", frames: 1 },
  ] },
  { id: "mimi-neko", label: "Mimi Neko", stickers: [
    { id: "mimi_neko_32047", label: "mimi_neko_32047", src: "assets/stickers/mimi-neko/mimi_neko_32047.png", frames: 24 },
    { id: "mimi_neko_32048", label: "mimi_neko_32048", src: "assets/stickers/mimi-neko/mimi_neko_32048.png", frames: 20 },
    { id: "mimi_neko_32049", label: "mimi_neko_32049", src: "assets/stickers/mimi-neko/mimi_neko_32049.png", frames: 24 },
    { id: "mimi_neko_32050", label: "mimi_neko_32050", src: "assets/stickers/mimi-neko/mimi_neko_32050.png", frames: 24 },
    { id: "mimi_neko_32051", label: "mimi_neko_32051", src: "assets/stickers/mimi-neko/mimi_neko_32051.png", frames: 12 },
    { id: "mimi_neko_32052", label: "mimi_neko_32052", src: "assets/stickers/mimi-neko/mimi_neko_32052.png", frames: 23 },
    { id: "mimi_neko_32053", label: "mimi_neko_32053", src: "assets/stickers/mimi-neko/mimi_neko_32053.png", frames: 24 },
    { id: "mimi_neko_32054", label: "mimi_neko_32054", src: "assets/stickers/mimi-neko/mimi_neko_32054.png", frames: 23 },
    { id: "mimi_neko_32055", label: "mimi_neko_32055", src: "assets/stickers/mimi-neko/mimi_neko_32055.png", frames: 24 },
    { id: "mimi_neko_32056", label: "mimi_neko_32056", src: "assets/stickers/mimi-neko/mimi_neko_32056.png", frames: 23 },
    { id: "mimi_neko_32057", label: "mimi_neko_32057", src: "assets/stickers/mimi-neko/mimi_neko_32057.png", frames: 24 },
    { id: "mimi_neko_32058", label: "mimi_neko_32058", src: "assets/stickers/mimi-neko/mimi_neko_32058.png", frames: 24 },
    { id: "mimi_neko_32059", label: "mimi_neko_32059", src: "assets/stickers/mimi-neko/mimi_neko_32059.png", frames: 8 },
    { id: "mimi_neko_32060", label: "mimi_neko_32060", src: "assets/stickers/mimi-neko/mimi_neko_32060.png", frames: 23 },
    { id: "mimi_neko_32061", label: "mimi_neko_32061", src: "assets/stickers/mimi-neko/mimi_neko_32061.png", frames: 24 },
    { id: "mimi_neko_32062", label: "mimi_neko_32062", src: "assets/stickers/mimi-neko/mimi_neko_32062.png", frames: 24 },
    { id: "mimi_neko_32063", label: "mimi_neko_32063", src: "assets/stickers/mimi-neko/mimi_neko_32063.png", frames: 24 },
    { id: "mimi_neko_32064", label: "mimi_neko_32064", src: "assets/stickers/mimi-neko/mimi_neko_32064.png", frames: 24 },
    { id: "mimi_neko_32065", label: "mimi_neko_32065", src: "assets/stickers/mimi-neko/mimi_neko_32065.png", frames: 24 },
    { id: "mimi_neko_32066", label: "mimi_neko_32066", src: "assets/stickers/mimi-neko/mimi_neko_32066.png", frames: 9 },
    { id: "mimi_neko_32067", label: "mimi_neko_32067", src: "assets/stickers/mimi-neko/mimi_neko_32067.png", frames: 20 },
    { id: "mimi_neko_32068", label: "mimi_neko_32068", src: "assets/stickers/mimi-neko/mimi_neko_32068.png", frames: 12 },
    { id: "mimi_neko_32069", label: "mimi_neko_32069", src: "assets/stickers/mimi-neko/mimi_neko_32069.png", frames: 24 },
    { id: "mimi_neko_32070", label: "mimi_neko_32070", src: "assets/stickers/mimi-neko/mimi_neko_32070.png", frames: 18 },
  ] },
  { id: "mimi-neko-5", label: "Mimi Neko 5", stickers: [
    { id: "mimi_neko_5_47740", label: "mimi_neko_5_47740", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47740.png", frames: 24 },
    { id: "mimi_neko_5_47741", label: "mimi_neko_5_47741", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47741.png", frames: 24 },
    { id: "mimi_neko_5_47742", label: "mimi_neko_5_47742", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47742.png", frames: 24 },
    { id: "mimi_neko_5_47743", label: "mimi_neko_5_47743", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47743.png", frames: 24 },
    { id: "mimi_neko_5_47744", label: "mimi_neko_5_47744", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47744.png", frames: 18 },
    { id: "mimi_neko_5_47745", label: "mimi_neko_5_47745", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47745.png", frames: 24 },
    { id: "mimi_neko_5_47746", label: "mimi_neko_5_47746", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47746.png", frames: 24 },
    { id: "mimi_neko_5_47747", label: "mimi_neko_5_47747", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47747.png", frames: 18 },
    { id: "mimi_neko_5_47748", label: "mimi_neko_5_47748", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47748.png", frames: 24 },
    { id: "mimi_neko_5_47749", label: "mimi_neko_5_47749", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47749.png", frames: 24 },
    { id: "mimi_neko_5_47750", label: "mimi_neko_5_47750", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47750.png", frames: 18 },
    { id: "mimi_neko_5_47751", label: "mimi_neko_5_47751", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47751.png", frames: 24 },
    { id: "mimi_neko_5_47752", label: "mimi_neko_5_47752", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47752.png", frames: 24 },
    { id: "mimi_neko_5_47753", label: "mimi_neko_5_47753", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47753.png", frames: 18 },
    { id: "mimi_neko_5_47754", label: "mimi_neko_5_47754", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47754.png", frames: 24 },
    { id: "mimi_neko_5_47755", label: "mimi_neko_5_47755", src: "assets/stickers/mimi-neko-5/mimi_neko_5_47755.png", frames: 24 },
  ] },
  { id: "mimi-neko-6", label: "Mimi Neko 6", stickers: [
    { id: "mimi_neko_6_49496", label: "mimi_neko_6_49496", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49496.png", frames: 25 },
    { id: "mimi_neko_6_49497", label: "mimi_neko_6_49497", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49497.png", frames: 24 },
    { id: "mimi_neko_6_49498", label: "mimi_neko_6_49498", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49498.png", frames: 24 },
    { id: "mimi_neko_6_49499", label: "mimi_neko_6_49499", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49499.png", frames: 20 },
    { id: "mimi_neko_6_49500", label: "mimi_neko_6_49500", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49500.png", frames: 24 },
    { id: "mimi_neko_6_49501", label: "mimi_neko_6_49501", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49501.png", frames: 16 },
    { id: "mimi_neko_6_49502", label: "mimi_neko_6_49502", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49502.png", frames: 24 },
    { id: "mimi_neko_6_49503", label: "mimi_neko_6_49503", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49503.png", frames: 25 },
    { id: "mimi_neko_6_49504", label: "mimi_neko_6_49504", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49504.png", frames: 21 },
    { id: "mimi_neko_6_49505", label: "mimi_neko_6_49505", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49505.png", frames: 24 },
    { id: "mimi_neko_6_49506", label: "mimi_neko_6_49506", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49506.png", frames: 24 },
    { id: "mimi_neko_6_49507", label: "mimi_neko_6_49507", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49507.png", frames: 33 },
    { id: "mimi_neko_6_49508", label: "mimi_neko_6_49508", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49508.png", frames: 25 },
    { id: "mimi_neko_6_49509", label: "mimi_neko_6_49509", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49509.png", frames: 24 },
    { id: "mimi_neko_6_49510", label: "mimi_neko_6_49510", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49510.png", frames: 25 },
    { id: "mimi_neko_6_49511", label: "mimi_neko_6_49511", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49511.png", frames: 22 },
    { id: "mimi_neko_6_49512", label: "mimi_neko_6_49512", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49512.png", frames: 24 },
    { id: "mimi_neko_6_49513", label: "mimi_neko_6_49513", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49513.png", frames: 16 },
    { id: "mimi_neko_6_49514", label: "mimi_neko_6_49514", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49514.png", frames: 24 },
    { id: "mimi_neko_6_49515", label: "mimi_neko_6_49515", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49515.png", frames: 20 },
    { id: "mimi_neko_6_49516", label: "mimi_neko_6_49516", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49516.png", frames: 24 },
    { id: "mimi_neko_6_49517", label: "mimi_neko_6_49517", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49517.png", frames: 20 },
    { id: "mimi_neko_6_49518", label: "mimi_neko_6_49518", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49518.png", frames: 24 },
    { id: "mimi_neko_6_49519", label: "mimi_neko_6_49519", src: "assets/stickers/mimi-neko-6/mimi_neko_6_49519.png", frames: 25 },
  ] },
  { id: "mimi-neko-couple", label: "Mimi & Neko Couple", stickers: [
    { id: "mimi_neko_couple_46320", label: "mimi_neko_couple_46320", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46320.png", frames: 15 },
    { id: "mimi_neko_couple_46321", label: "mimi_neko_couple_46321", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46321.png", frames: 11 },
    { id: "mimi_neko_couple_46322", label: "mimi_neko_couple_46322", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46322.png", frames: 4 },
    { id: "mimi_neko_couple_46323", label: "mimi_neko_couple_46323", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46323.png", frames: 24 },
    { id: "mimi_neko_couple_46324", label: "mimi_neko_couple_46324", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46324.png", frames: 15 },
    { id: "mimi_neko_couple_46325", label: "mimi_neko_couple_46325", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46325.png", frames: 18 },
    { id: "mimi_neko_couple_46326", label: "mimi_neko_couple_46326", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46326.png", frames: 4 },
    { id: "mimi_neko_couple_46327", label: "mimi_neko_couple_46327", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46327.png", frames: 6 },
    { id: "mimi_neko_couple_46328", label: "mimi_neko_couple_46328", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46328.png", frames: 20 },
    { id: "mimi_neko_couple_46329", label: "mimi_neko_couple_46329", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46329.png", frames: 17 },
    { id: "mimi_neko_couple_46330", label: "mimi_neko_couple_46330", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46330.png", frames: 19 },
    { id: "mimi_neko_couple_46331", label: "mimi_neko_couple_46331", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46331.png", frames: 20 },
    { id: "mimi_neko_couple_46332", label: "mimi_neko_couple_46332", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46332.png", frames: 20 },
    { id: "mimi_neko_couple_46333", label: "mimi_neko_couple_46333", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46333.png", frames: 24 },
    { id: "mimi_neko_couple_46334", label: "mimi_neko_couple_46334", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46334.png", frames: 15 },
    { id: "mimi_neko_couple_46335", label: "mimi_neko_couple_46335", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46335.png", frames: 24 },
    { id: "mimi_neko_couple_46336", label: "mimi_neko_couple_46336", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46336.png", frames: 12 },
    { id: "mimi_neko_couple_46337", label: "mimi_neko_couple_46337", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46337.png", frames: 22 },
    { id: "mimi_neko_couple_46338", label: "mimi_neko_couple_46338", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46338.png", frames: 15 },
    { id: "mimi_neko_couple_46339", label: "mimi_neko_couple_46339", src: "assets/stickers/mimi-neko-couple/mimi_neko_couple_46339.png", frames: 10 },
  ] },
  { id: "pikalong", label: "Pikalong", stickers: [
    { id: "pikalong_27446", label: "pikalong_27446", src: "assets/stickers/pikalong/pikalong_27446.png", frames: 14 },
    { id: "pikalong_27447", label: "pikalong_27447", src: "assets/stickers/pikalong/pikalong_27447.png", frames: 4 },
    { id: "pikalong_27448", label: "pikalong_27448", src: "assets/stickers/pikalong/pikalong_27448.png", frames: 6 },
    { id: "pikalong_27449", label: "pikalong_27449", src: "assets/stickers/pikalong/pikalong_27449.png", frames: 4 },
    { id: "pikalong_27450", label: "pikalong_27450", src: "assets/stickers/pikalong/pikalong_27450.png", frames: 9 },
    { id: "pikalong_27451", label: "pikalong_27451", src: "assets/stickers/pikalong/pikalong_27451.png", frames: 4 },
    { id: "pikalong_27452", label: "pikalong_27452", src: "assets/stickers/pikalong/pikalong_27452.png", frames: 4 },
    { id: "pikalong_27453", label: "pikalong_27453", src: "assets/stickers/pikalong/pikalong_27453.png", frames: 6 },
    { id: "pikalong_27454", label: "pikalong_27454", src: "assets/stickers/pikalong/pikalong_27454.png", frames: 5 },
    { id: "pikalong_27455", label: "pikalong_27455", src: "assets/stickers/pikalong/pikalong_27455.png", frames: 9 },
    { id: "pikalong_27456", label: "pikalong_27456", src: "assets/stickers/pikalong/pikalong_27456.png", frames: 15 },
    { id: "pikalong_27457", label: "pikalong_27457", src: "assets/stickers/pikalong/pikalong_27457.png", frames: 8 },
    { id: "pikalong_27458", label: "pikalong_27458", src: "assets/stickers/pikalong/pikalong_27458.png", frames: 11 },
    { id: "pikalong_27459", label: "pikalong_27459", src: "assets/stickers/pikalong/pikalong_27459.png", frames: 12 },
    { id: "pikalong_27460", label: "pikalong_27460", src: "assets/stickers/pikalong/pikalong_27460.png", frames: 8 },
  ] },
  { id: "piyomaru", label: "Piyomaru", stickers: [
    { id: "piyomaru_0f26c98df5c81c9645d9", label: "piyomaru_0f26c98df5c81c9645d9", src: "assets/stickers/piyomaru/piyomaru_0f26c98df5c81c9645d9.png", frames: 1 },
    { id: "piyomaru_2d6ce2c7de8237dc6e93", label: "piyomaru_2d6ce2c7de8237dc6e93", src: "assets/stickers/piyomaru/piyomaru_2d6ce2c7de8237dc6e93.png", frames: 1 },
    { id: "piyomaru_2e06f7adcbe822b67bf9", label: "piyomaru_2e06f7adcbe822b67bf9", src: "assets/stickers/piyomaru/piyomaru_2e06f7adcbe822b67bf9.png", frames: 1 },
    { id: "piyomaru_2fa6ed0dd14838166159", label: "piyomaru_2fa6ed0dd14838166159", src: "assets/stickers/piyomaru/piyomaru_2fa6ed0dd14838166159.png", frames: 1 },
    { id: "piyomaru_4894863fba7a53240a6b", label: "piyomaru_4894863fba7a53240a6b", src: "assets/stickers/piyomaru/piyomaru_4894863fba7a53240a6b.png", frames: 1 },
    { id: "piyomaru_4b128cb9b0fc59a200ed", label: "piyomaru_4b128cb9b0fc59a200ed", src: "assets/stickers/piyomaru/piyomaru_4b128cb9b0fc59a200ed.png", frames: 1 },
    { id: "piyomaru_5f609acba68e4fd0169f", label: "piyomaru_5f609acba68e4fd0169f", src: "assets/stickers/piyomaru/piyomaru_5f609acba68e4fd0169f.png", frames: 1 },
    { id: "piyomaru_6fffa4549811714f2800", label: "piyomaru_6fffa4549811714f2800", src: "assets/stickers/piyomaru/piyomaru_6fffa4549811714f2800.png", frames: 1 },
    { id: "piyomaru_7feab7418b04625a3b15", label: "piyomaru_7feab7418b04625a3b15", src: "assets/stickers/piyomaru/piyomaru_7feab7418b04625a3b15.png", frames: 1 },
    { id: "piyomaru_87204d8b71ce9890c1df", label: "piyomaru_87204d8b71ce9890c1df", src: "assets/stickers/piyomaru/piyomaru_87204d8b71ce9890c1df.png", frames: 1 },
    { id: "piyomaru_9c4855e369a680f8d9b7", label: "piyomaru_9c4855e369a680f8d9b7", src: "assets/stickers/piyomaru/piyomaru_9c4855e369a680f8d9b7.png", frames: 1 },
    { id: "piyomaru_a0b7611c5d59b407ed48", label: "piyomaru_a0b7611c5d59b407ed48", src: "assets/stickers/piyomaru/piyomaru_a0b7611c5d59b407ed48.png", frames: 1 },
    { id: "piyomaru_a62c62875ec2b79ceed3", label: "piyomaru_a62c62875ec2b79ceed3", src: "assets/stickers/piyomaru/piyomaru_a62c62875ec2b79ceed3.png", frames: 1 },
    { id: "piyomaru_b5b66a1d5658bf06e649", label: "piyomaru_b5b66a1d5658bf06e649", src: "assets/stickers/piyomaru/piyomaru_b5b66a1d5658bf06e649.png", frames: 1 },
    { id: "piyomaru_b90667ad5be8b2b6ebf9", label: "piyomaru_b90667ad5be8b2b6ebf9", src: "assets/stickers/piyomaru/piyomaru_b90667ad5be8b2b6ebf9.png", frames: 1 },
    { id: "piyomaru_c0af03043f41d61f8f50", label: "piyomaru_c0af03043f41d61f8f50", src: "assets/stickers/piyomaru/piyomaru_c0af03043f41d61f8f50.png", frames: 1 },
    { id: "piyomaru_cb0217a92becc2b29bfd", label: "piyomaru_cb0217a92becc2b29bfd", src: "assets/stickers/piyomaru/piyomaru_cb0217a92becc2b29bfd.png", frames: 1 },
    { id: "piyomaru_cc3a149128d4c18a98c5", label: "piyomaru_cc3a149128d4c18a98c5", src: "assets/stickers/piyomaru/piyomaru_cc3a149128d4c18a98c5.png", frames: 1 },
    { id: "piyomaru_d25712fc2eb9c7e79ea8", label: "piyomaru_d25712fc2eb9c7e79ea8", src: "assets/stickers/piyomaru/piyomaru_d25712fc2eb9c7e79ea8.png", frames: 1 },
    { id: "piyomaru_e428398305c6ec98b5d7", label: "piyomaru_e428398305c6ec98b5d7", src: "assets/stickers/piyomaru/piyomaru_e428398305c6ec98b5d7.png", frames: 1 },
  ] },
  { id: "piyomaru-2", label: "Piyomaru 2", stickers: [
    { id: "piyomaru_2_21231", label: "piyomaru_2_21231", src: "assets/stickers/piyomaru-2/piyomaru_2_21231.png", frames: 4 },
    { id: "piyomaru_2_21232", label: "piyomaru_2_21232", src: "assets/stickers/piyomaru-2/piyomaru_2_21232.png", frames: 4 },
    { id: "piyomaru_2_21233", label: "piyomaru_2_21233", src: "assets/stickers/piyomaru-2/piyomaru_2_21233.png", frames: 4 },
    { id: "piyomaru_2_21234", label: "piyomaru_2_21234", src: "assets/stickers/piyomaru-2/piyomaru_2_21234.png", frames: 4 },
    { id: "piyomaru_2_21235", label: "piyomaru_2_21235", src: "assets/stickers/piyomaru-2/piyomaru_2_21235.png", frames: 4 },
    { id: "piyomaru_2_21236", label: "piyomaru_2_21236", src: "assets/stickers/piyomaru-2/piyomaru_2_21236.png", frames: 4 },
    { id: "piyomaru_2_21237", label: "piyomaru_2_21237", src: "assets/stickers/piyomaru-2/piyomaru_2_21237.png", frames: 4 },
    { id: "piyomaru_2_21238", label: "piyomaru_2_21238", src: "assets/stickers/piyomaru-2/piyomaru_2_21238.png", frames: 4 },
    { id: "piyomaru_2_21239", label: "piyomaru_2_21239", src: "assets/stickers/piyomaru-2/piyomaru_2_21239.png", frames: 4 },
    { id: "piyomaru_2_21240", label: "piyomaru_2_21240", src: "assets/stickers/piyomaru-2/piyomaru_2_21240.png", frames: 4 },
    { id: "piyomaru_2_21241", label: "piyomaru_2_21241", src: "assets/stickers/piyomaru-2/piyomaru_2_21241.png", frames: 4 },
    { id: "piyomaru_2_21242", label: "piyomaru_2_21242", src: "assets/stickers/piyomaru-2/piyomaru_2_21242.png", frames: 4 },
    { id: "piyomaru_2_21243", label: "piyomaru_2_21243", src: "assets/stickers/piyomaru-2/piyomaru_2_21243.png", frames: 4 },
    { id: "piyomaru_2_21244", label: "piyomaru_2_21244", src: "assets/stickers/piyomaru-2/piyomaru_2_21244.png", frames: 4 },
    { id: "piyomaru_2_21245", label: "piyomaru_2_21245", src: "assets/stickers/piyomaru-2/piyomaru_2_21245.png", frames: 4 },
    { id: "piyomaru_2_21246", label: "piyomaru_2_21246", src: "assets/stickers/piyomaru-2/piyomaru_2_21246.png", frames: 4 },
    { id: "piyomaru_2_21247", label: "piyomaru_2_21247", src: "assets/stickers/piyomaru-2/piyomaru_2_21247.png", frames: 4 },
    { id: "piyomaru_2_21248", label: "piyomaru_2_21248", src: "assets/stickers/piyomaru-2/piyomaru_2_21248.png", frames: 4 },
    { id: "piyomaru_2_21249", label: "piyomaru_2_21249", src: "assets/stickers/piyomaru-2/piyomaru_2_21249.png", frames: 4 },
    { id: "piyomaru_2_21250", label: "piyomaru_2_21250", src: "assets/stickers/piyomaru-2/piyomaru_2_21250.png", frames: 4 },
    { id: "piyomaru_2_21251", label: "piyomaru_2_21251", src: "assets/stickers/piyomaru-2/piyomaru_2_21251.png", frames: 4 },
    { id: "piyomaru_2_21252", label: "piyomaru_2_21252", src: "assets/stickers/piyomaru-2/piyomaru_2_21252.png", frames: 4 },
    { id: "piyomaru_2_21253", label: "piyomaru_2_21253", src: "assets/stickers/piyomaru-2/piyomaru_2_21253.png", frames: 4 },
    { id: "piyomaru_2_21254", label: "piyomaru_2_21254", src: "assets/stickers/piyomaru-2/piyomaru_2_21254.png", frames: 4 },
  ] },
  { id: "quynh-aka-2", label: "Qu\u1ef3nh Aka 2", stickers: [
    { id: "quynh_aka_2_21271", label: "quynh_aka_2_21271", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21271.png", frames: 1 },
    { id: "quynh_aka_2_21272", label: "quynh_aka_2_21272", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21272.png", frames: 1 },
    { id: "quynh_aka_2_21273", label: "quynh_aka_2_21273", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21273.png", frames: 1 },
    { id: "quynh_aka_2_21274", label: "quynh_aka_2_21274", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21274.png", frames: 1 },
    { id: "quynh_aka_2_21275", label: "quynh_aka_2_21275", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21275.png", frames: 1 },
    { id: "quynh_aka_2_21276", label: "quynh_aka_2_21276", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21276.png", frames: 1 },
    { id: "quynh_aka_2_21277", label: "quynh_aka_2_21277", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21277.png", frames: 1 },
    { id: "quynh_aka_2_21278", label: "quynh_aka_2_21278", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21278.png", frames: 1 },
    { id: "quynh_aka_2_21279", label: "quynh_aka_2_21279", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21279.png", frames: 1 },
    { id: "quynh_aka_2_21280", label: "quynh_aka_2_21280", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21280.png", frames: 1 },
    { id: "quynh_aka_2_21281", label: "quynh_aka_2_21281", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21281.png", frames: 1 },
    { id: "quynh_aka_2_21282", label: "quynh_aka_2_21282", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21282.png", frames: 1 },
    { id: "quynh_aka_2_21283", label: "quynh_aka_2_21283", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21283.png", frames: 1 },
    { id: "quynh_aka_2_21284", label: "quynh_aka_2_21284", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21284.png", frames: 1 },
    { id: "quynh_aka_2_21285", label: "quynh_aka_2_21285", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21285.png", frames: 1 },
    { id: "quynh_aka_2_21286", label: "quynh_aka_2_21286", src: "assets/stickers/quynh-aka-2/quynh_aka_2_21286.png", frames: 1 },
  ] },
  { id: "tieu-yeu-nam", label: "Ti\u1ec3u Y\u00eau Nam", stickers: [
    { id: "tieu_yeu_nam_472", label: "tieu_yeu_nam_472", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_472.png", frames: 3 },
    { id: "tieu_yeu_nam_473", label: "tieu_yeu_nam_473", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_473.png", frames: 4 },
    { id: "tieu_yeu_nam_474", label: "tieu_yeu_nam_474", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_474.png", frames: 4 },
    { id: "tieu_yeu_nam_475", label: "tieu_yeu_nam_475", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_475.png", frames: 4 },
    { id: "tieu_yeu_nam_476", label: "tieu_yeu_nam_476", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_476.png", frames: 2 },
    { id: "tieu_yeu_nam_478", label: "tieu_yeu_nam_478", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_478.png", frames: 4 },
    { id: "tieu_yeu_nam_479", label: "tieu_yeu_nam_479", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_479.png", frames: 4 },
    { id: "tieu_yeu_nam_480", label: "tieu_yeu_nam_480", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_480.png", frames: 3 },
    { id: "tieu_yeu_nam_481", label: "tieu_yeu_nam_481", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_481.png", frames: 2 },
    { id: "tieu_yeu_nam_482", label: "tieu_yeu_nam_482", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_482.png", frames: 2 },
    { id: "tieu_yeu_nam_483", label: "tieu_yeu_nam_483", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_483.png", frames: 2 },
    { id: "tieu_yeu_nam_485", label: "tieu_yeu_nam_485", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_485.png", frames: 4 },
    { id: "tieu_yeu_nam_486", label: "tieu_yeu_nam_486", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_486.png", frames: 2 },
    { id: "tieu_yeu_nam_487", label: "tieu_yeu_nam_487", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_487.png", frames: 4 },
    { id: "tieu_yeu_nam_488", label: "tieu_yeu_nam_488", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_488.png", frames: 4 },
    { id: "tieu_yeu_nam_489", label: "tieu_yeu_nam_489", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_489.png", frames: 3 },
    { id: "tieu_yeu_nam_490", label: "tieu_yeu_nam_490", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_490.png", frames: 4 },
    { id: "tieu_yeu_nam_491", label: "tieu_yeu_nam_491", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_491.png", frames: 4 },
    { id: "tieu_yeu_nam_492", label: "tieu_yeu_nam_492", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_492.png", frames: 2 },
    { id: "tieu_yeu_nam_493", label: "tieu_yeu_nam_493", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_493.png", frames: 4 },
    { id: "tieu_yeu_nam_494", label: "tieu_yeu_nam_494", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_494.png", frames: 4 },
    { id: "tieu_yeu_nam_495", label: "tieu_yeu_nam_495", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_495.png", frames: 3 },
    { id: "tieu_yeu_nam_496", label: "tieu_yeu_nam_496", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_496.png", frames: 3 },
    { id: "tieu_yeu_nam_497", label: "tieu_yeu_nam_497", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_497.png", frames: 4 },
    { id: "tieu_yeu_nam_498", label: "tieu_yeu_nam_498", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_498.png", frames: 4 },
    { id: "tieu_yeu_nam_499", label: "tieu_yeu_nam_499", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_499.png", frames: 2 },
    { id: "tieu_yeu_nam_500", label: "tieu_yeu_nam_500", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_500.png", frames: 4 },
    { id: "tieu_yeu_nam_501", label: "tieu_yeu_nam_501", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_501.png", frames: 2 },
    { id: "tieu_yeu_nam_502", label: "tieu_yeu_nam_502", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_502.png", frames: 5 },
    { id: "tieu_yeu_nam_503", label: "tieu_yeu_nam_503", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_503.png", frames: 4 },
    { id: "tieu_yeu_nam_504", label: "tieu_yeu_nam_504", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_504.png", frames: 4 },
    { id: "tieu_yeu_nam_525", label: "tieu_yeu_nam_525", src: "assets/stickers/tieu-yeu-nam/tieu_yeu_nam_525.png", frames: 2 },
  ] },
  { id: "tieu-yeu-nu", label: "Ti\u1ec3u Y\u00eau N\u1eef", stickers: [
    { id: "tieu_yeu_nu_505", label: "tieu_yeu_nu_505", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_505.png", frames: 3 },
    { id: "tieu_yeu_nu_506", label: "tieu_yeu_nu_506", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_506.png", frames: 4 },
    { id: "tieu_yeu_nu_507", label: "tieu_yeu_nu_507", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_507.png", frames: 3 },
    { id: "tieu_yeu_nu_508", label: "tieu_yeu_nu_508", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_508.png", frames: 4 },
    { id: "tieu_yeu_nu_509", label: "tieu_yeu_nu_509", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_509.png", frames: 3 },
    { id: "tieu_yeu_nu_511", label: "tieu_yeu_nu_511", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_511.png", frames: 2 },
    { id: "tieu_yeu_nu_512", label: "tieu_yeu_nu_512", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_512.png", frames: 2 },
    { id: "tieu_yeu_nu_513", label: "tieu_yeu_nu_513", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_513.png", frames: 3 },
    { id: "tieu_yeu_nu_514", label: "tieu_yeu_nu_514", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_514.png", frames: 4 },
    { id: "tieu_yeu_nu_515", label: "tieu_yeu_nu_515", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_515.png", frames: 4 },
    { id: "tieu_yeu_nu_516", label: "tieu_yeu_nu_516", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_516.png", frames: 3 },
    { id: "tieu_yeu_nu_517", label: "tieu_yeu_nu_517", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_517.png", frames: 4 },
    { id: "tieu_yeu_nu_518", label: "tieu_yeu_nu_518", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_518.png", frames: 4 },
    { id: "tieu_yeu_nu_519", label: "tieu_yeu_nu_519", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_519.png", frames: 3 },
    { id: "tieu_yeu_nu_520", label: "tieu_yeu_nu_520", src: "assets/stickers/tieu-yeu-nu/tieu_yeu_nu_520.png", frames: 4 },
  ] },
  { id: "tonton-friends", label: "Tonton Friends", stickers: [
    { id: "tonton_friends04f78a47b6025f5c0613", label: "tonton_friends04f78a47b6025f5c0613", src: "assets/stickers/tonton-friends/tonton_friends04f78a47b6025f5c0613.png", frames: 1 },
    { id: "tonton_friends0ad98969b52c5c72053d", label: "tonton_friends0ad98969b52c5c72053d", src: "assets/stickers/tonton-friends/tonton_friends0ad98969b52c5c72053d.png", frames: 1 },
    { id: "tonton_friends1", label: "tonton_friends1", src: "assets/stickers/tonton-friends/tonton_friends1.png", frames: 1 },
    { id: "tonton_friends11c59b75a7304e6e1721", label: "tonton_friends11c59b75a7304e6e1721", src: "assets/stickers/tonton-friends/tonton_friends11c59b75a7304e6e1721.png", frames: 1 },
    { id: "tonton_friends2479a8c9948c7dd2249d", label: "tonton_friends2479a8c9948c7dd2249d", src: "assets/stickers/tonton-friends/tonton_friends2479a8c9948c7dd2249d.png", frames: 1 },
    { id: "tonton_friends30e1bf5183146a4a3305", label: "tonton_friends30e1bf5183146a4a3305", src: "assets/stickers/tonton-friends/tonton_friends30e1bf5183146a4a3305.png", frames: 1 },
    { id: "tonton_friends3707bcb780f269ac30e3", label: "tonton_friends3707bcb780f269ac30e3", src: "assets/stickers/tonton-friends/tonton_friends3707bcb780f269ac30e3.png", frames: 1 },
    { id: "tonton_friends39a94a1a765f9f01c64e", label: "tonton_friends39a94a1a765f9f01c64e", src: "assets/stickers/tonton-friends/tonton_friends39a94a1a765f9f01c64e.png", frames: 1 },
    { id: "tonton_friends456c37df0b9ae2c4bb8b", label: "tonton_friends456c37df0b9ae2c4bb8b", src: "assets/stickers/tonton-friends/tonton_friends456c37df0b9ae2c4bb8b.png", frames: 1 },
    { id: "tonton_friends567fd7cfeb8a02d45b9b", label: "tonton_friends567fd7cfeb8a02d45b9b", src: "assets/stickers/tonton-friends/tonton_friends567fd7cfeb8a02d45b9b.png", frames: 1 },
    { id: "tonton_friends5f8bd23bee7e07205e6f", label: "tonton_friends5f8bd23bee7e07205e6f", src: "assets/stickers/tonton-friends/tonton_friends5f8bd23bee7e07205e6f.png", frames: 1 },
    { id: "tonton_friends7b0ffcbfc0fa29a470eb", label: "tonton_friends7b0ffcbfc0fa29a470eb", src: "assets/stickers/tonton-friends/tonton_friends7b0ffcbfc0fa29a470eb.png", frames: 1 },
    { id: "tonton_friends85ab071b3b5ed2008b4f", label: "tonton_friends85ab071b3b5ed2008b4f", src: "assets/stickers/tonton-friends/tonton_friends85ab071b3b5ed2008b4f.png", frames: 1 },
    { id: "tonton_friends8b580be837addef387bc", label: "tonton_friends8b580be837addef387bc", src: "assets/stickers/tonton-friends/tonton_friends8b580be837addef387bc.png", frames: 1 },
    { id: "tonton_friendsa9682dd8119df8c3a18c", label: "tonton_friendsa9682dd8119df8c3a18c", src: "assets/stickers/tonton-friends/tonton_friendsa9682dd8119df8c3a18c.png", frames: 1 },
    { id: "tonton_friendsb04f2cff10baf9e4a0ab", label: "tonton_friendsb04f2cff10baf9e4a0ab", src: "assets/stickers/tonton-friends/tonton_friendsb04f2cff10baf9e4a0ab.png", frames: 1 },
    { id: "tonton_friendscc93452379669038c977", label: "tonton_friendscc93452379669038c977", src: "assets/stickers/tonton-friends/tonton_friendscc93452379669038c977.png", frames: 1 },
    { id: "tonton_friendscf994a29766c9f32c67d", label: "tonton_friendscf994a29766c9f32c67d", src: "assets/stickers/tonton-friends/tonton_friendscf994a29766c9f32c67d.png", frames: 1 },
    { id: "tonton_friendsdcf35a4366068f58d617", label: "tonton_friendsdcf35a4366068f58d617", src: "assets/stickers/tonton-friends/tonton_friendsdcf35a4366068f58d617.png", frames: 1 },
    { id: "tonton_friendse0279194add1448f1dc0", label: "tonton_friendse0279194add1448f1dc0", src: "assets/stickers/tonton-friends/tonton_friendse0279194add1448f1dc0.png", frames: 1 },
    { id: "tonton_friendsff8277324b77a229fb66", label: "tonton_friendsff8277324b77a229fb66", src: "assets/stickers/tonton-friends/tonton_friendsff8277324b77a229fb66.png", frames: 1 },
  ] },
  { id: "troc-trang", label: "Tr\u1ecdc Tr\u0103ng", stickers: [
    { id: "troc_trang_46952", label: "troc_trang_46952", src: "assets/stickers/troc-trang/troc_trang_46952.png", frames: 1 },
    { id: "troc_trang_46953", label: "troc_trang_46953", src: "assets/stickers/troc-trang/troc_trang_46953.png", frames: 1 },
    { id: "troc_trang_46954", label: "troc_trang_46954", src: "assets/stickers/troc-trang/troc_trang_46954.png", frames: 1 },
    { id: "troc_trang_46955", label: "troc_trang_46955", src: "assets/stickers/troc-trang/troc_trang_46955.png", frames: 1 },
    { id: "troc_trang_46956", label: "troc_trang_46956", src: "assets/stickers/troc-trang/troc_trang_46956.png", frames: 1 },
    { id: "troc_trang_46957", label: "troc_trang_46957", src: "assets/stickers/troc-trang/troc_trang_46957.png", frames: 1 },
    { id: "troc_trang_46958", label: "troc_trang_46958", src: "assets/stickers/troc-trang/troc_trang_46958.png", frames: 1 },
    { id: "troc_trang_46959", label: "troc_trang_46959", src: "assets/stickers/troc-trang/troc_trang_46959.png", frames: 1 },
    { id: "troc_trang_46960", label: "troc_trang_46960", src: "assets/stickers/troc-trang/troc_trang_46960.png", frames: 1 },
    { id: "troc_trang_46961", label: "troc_trang_46961", src: "assets/stickers/troc-trang/troc_trang_46961.png", frames: 1 },
    { id: "troc_trang_46962", label: "troc_trang_46962", src: "assets/stickers/troc-trang/troc_trang_46962.png", frames: 1 },
    { id: "troc_trang_46963", label: "troc_trang_46963", src: "assets/stickers/troc-trang/troc_trang_46963.png", frames: 1 },
  ] },
  { id: "usagyuuun", label: "Usagyuuun Hay Ra D\u1ebb", stickers: [
    { id: "usagyuuun_hay_ra_de_47145", label: "usagyuuun_hay_ra_de_47145", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47145.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47146", label: "usagyuuun_hay_ra_de_47146", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47146.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47147", label: "usagyuuun_hay_ra_de_47147", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47147.png", frames: 16 },
    { id: "usagyuuun_hay_ra_de_47148", label: "usagyuuun_hay_ra_de_47148", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47148.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47149", label: "usagyuuun_hay_ra_de_47149", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47149.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47150", label: "usagyuuun_hay_ra_de_47150", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47150.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47151", label: "usagyuuun_hay_ra_de_47151", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47151.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47152", label: "usagyuuun_hay_ra_de_47152", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47152.png", frames: 20 },
    { id: "usagyuuun_hay_ra_de_47153", label: "usagyuuun_hay_ra_de_47153", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47153.png", frames: 17 },
    { id: "usagyuuun_hay_ra_de_47154", label: "usagyuuun_hay_ra_de_47154", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47154.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47155", label: "usagyuuun_hay_ra_de_47155", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47155.png", frames: 20 },
    { id: "usagyuuun_hay_ra_de_47156", label: "usagyuuun_hay_ra_de_47156", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47156.png", frames: 16 },
    { id: "usagyuuun_hay_ra_de_47157", label: "usagyuuun_hay_ra_de_47157", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47157.png", frames: 20 },
    { id: "usagyuuun_hay_ra_de_47158", label: "usagyuuun_hay_ra_de_47158", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47158.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47159", label: "usagyuuun_hay_ra_de_47159", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47159.png", frames: 15 },
    { id: "usagyuuun_hay_ra_de_47160", label: "usagyuuun_hay_ra_de_47160", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47160.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47161", label: "usagyuuun_hay_ra_de_47161", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47161.png", frames: 20 },
    { id: "usagyuuun_hay_ra_de_47162", label: "usagyuuun_hay_ra_de_47162", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47162.png", frames: 20 },
    { id: "usagyuuun_hay_ra_de_47163", label: "usagyuuun_hay_ra_de_47163", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47163.png", frames: 20 },
    { id: "usagyuuun_hay_ra_de_47164", label: "usagyuuun_hay_ra_de_47164", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47164.png", frames: 17 },
    { id: "usagyuuun_hay_ra_de_47165", label: "usagyuuun_hay_ra_de_47165", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47165.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47166", label: "usagyuuun_hay_ra_de_47166", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47166.png", frames: 18 },
    { id: "usagyuuun_hay_ra_de_47167", label: "usagyuuun_hay_ra_de_47167", src: "assets/stickers/usagyuuun/usagyuuun_hay_ra_de_47167.png", frames: 16 },
  ] },
  { id: "zapy-do-tri", label: "Zapy D\u1edf Tri", stickers: [
    { id: "zapy_do_tri_1342e32ade6f37316e7e", label: "zapy_do_tri_1342e32ade6f37316e7e", src: "assets/stickers/zapy-do-tri/zapy_do_tri_1342e32ade6f37316e7e.png", frames: 1 },
    { id: "zapy_do_tri_1391edf9d0bc39e260ad", label: "zapy_do_tri_1391edf9d0bc39e260ad", src: "assets/stickers/zapy-do-tri/zapy_do_tri_1391edf9d0bc39e260ad.png", frames: 1 },
    { id: "zapy_do_tri_1c66e50ed84b3115685a", label: "zapy_do_tri_1c66e50ed84b3115685a", src: "assets/stickers/zapy-do-tri/zapy_do_tri_1c66e50ed84b3115685a.png", frames: 1 },
    { id: "zapy_do_tri_2cdad7b2eaf703a95ae6", label: "zapy_do_tri_2cdad7b2eaf703a95ae6", src: "assets/stickers/zapy-do-tri/zapy_do_tri_2cdad7b2eaf703a95ae6.png", frames: 1 },
    { id: "zapy_do_tri_2ddcdab4e7f10eaf57e0", label: "zapy_do_tri_2ddcdab4e7f10eaf57e0", src: "assets/stickers/zapy-do-tri/zapy_do_tri_2ddcdab4e7f10eaf57e0.png", frames: 1 },
    { id: "zapy_do_tri_5bccaaa497e17ebf27f0", label: "zapy_do_tri_5bccaaa497e17ebf27f0", src: "assets/stickers/zapy-do-tri/zapy_do_tri_5bccaaa497e17ebf27f0.png", frames: 1 },
    { id: "zapy_do_tri_76be83d6be9357cd0e82", label: "zapy_do_tri_76be83d6be9357cd0e82", src: "assets/stickers/zapy-do-tri/zapy_do_tri_76be83d6be9357cd0e82.png", frames: 1 },
    { id: "zapy_do_tri_a155593d64788d26d469", label: "zapy_do_tri_a155593d64788d26d469", src: "assets/stickers/zapy-do-tri/zapy_do_tri_a155593d64788d26d469.png", frames: 1 },
    { id: "zapy_do_tri_a2fd549569d0808ed9c1", label: "zapy_do_tri_a2fd549569d0808ed9c1", src: "assets/stickers/zapy-do-tri/zapy_do_tri_a2fd549569d0808ed9c1.png", frames: 1 },
    { id: "zapy_do_tri_b0804fe872ad9bf3c2bc", label: "zapy_do_tri_b0804fe872ad9bf3c2bc", src: "assets/stickers/zapy-do-tri/zapy_do_tri_b0804fe872ad9bf3c2bc.png", frames: 1 },
    { id: "zapy_do_tri_e5eb11832cc6c5989cd7", label: "zapy_do_tri_e5eb11832cc6c5989cd7", src: "assets/stickers/zapy-do-tri/zapy_do_tri_e5eb11832cc6c5989cd7.png", frames: 1 },
    { id: "zapy_do_tri_f5eb0f8332c6db9882d7", label: "zapy_do_tri_f5eb0f8332c6db9882d7", src: "assets/stickers/zapy-do-tri/zapy_do_tri_f5eb0f8332c6db9882d7.png", frames: 1 },
  ] },
  { id: "zapy-thanh-am", label: "Zapy Thanh \u00c2m", stickers: [
    { id: "zapy_thanh_am_tieng_viet_0143d722ea6703395a76", label: "zapy_thanh_am_tieng_viet_0143d722ea6703395a76", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_0143d722ea6703395a76.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_30c5dfa4e2e10bbf52f0", label: "zapy_thanh_am_tieng_viet_30c5dfa4e2e10bbf52f0", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_30c5dfa4e2e10bbf52f0.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_3940d021ed64043a5d75", label: "zapy_thanh_am_tieng_viet_3940d021ed64043a5d75", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_3940d021ed64043a5d75.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_3d4dd32cee6907375e78", label: "zapy_thanh_am_tieng_viet_3d4dd32cee6907375e78", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_3d4dd32cee6907375e78.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_58d6b5b788f261ac38e3", label: "zapy_thanh_am_tieng_viet_58d6b5b788f261ac38e3", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_58d6b5b788f261ac38e3.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_69fc859db8d8518608c9", label: "zapy_thanh_am_tieng_viet_69fc859db8d8518608c9", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_69fc859db8d8518608c9.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_728fa0ee9dab74f52dba", label: "zapy_thanh_am_tieng_viet_728fa0ee9dab74f52dba", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_728fa0ee9dab74f52dba.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_7d159574a831416f1820", label: "zapy_thanh_am_tieng_viet_7d159574a831416f1820", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_7d159574a831416f1820.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_88ff589e65db8c85d5ca", label: "zapy_thanh_am_tieng_viet_88ff589e65db8c85d5ca", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_88ff589e65db8c85d5ca.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_9f304c517114984ac105", label: "zapy_thanh_am_tieng_viet_9f304c517114984ac105", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_9f304c517114984ac105.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_c60817692a2cc3729a3d", label: "zapy_thanh_am_tieng_viet_c60817692a2cc3729a3d", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_c60817692a2cc3729a3d.png", frames: 1 },
    { id: "zapy_thanh_am_tieng_viet_e99a02fb3fbed6e08faf", label: "zapy_thanh_am_tieng_viet_e99a02fb3fbed6e08faf", src: "assets/stickers/zapy-thanh-am/zapy_thanh_am_tieng_viet_e99a02fb3fbed6e08faf.png", frames: 1 },
  ] },
];
const chatStickers = chatStickerGroups.flatMap(group => group.stickers);
// legacy sticker ids (pre-repack, e.g. "ami-01") map to filenames, which are the
// new ids — aliases let old messages render and old recent-sticker lists resolve
const legacyStickerIds = { "ami-01": "ami_43516", "ami-02": "ami_43517", "ami-03": "ami_43520", "ami-04": "ami_43521", "ami-05": "ami_43522", "ami-06": "ami_43523", "ami-07": "ami_43525", "ami-08": "ami_43526", "ami-09": "ami_43527", "ami-10": "ami_43528", "ami-11": "ami_43548", "ami-12": "ami_43550", "ami-13": "ami_43551", "ami-14": "ami_43554", "ami-15": "ami_43557", "ami-16": "ami_43558", "ami-17": "ami_45351", "ami-18": "ami_45384", "ami-19": "ami_45417", "ami-20": "ami_45418", "bu-mat-ngao-01": "bu_mat_ngao_13b4569b6ade8380dacf", "bu-mat-ngao-02": "bu_mat_ngao_193f57106b55820bdb44", "bu-mat-ngao-03": "bu_mat_ngao_1965524a6e0f8751de1e", "bu-mat-ngao-04": "bu_mat_ngao_1a8828a714e2fdbca4f3", "bu-mat-ngao-05": "bu_mat_ngao_23516f7e533bba65e32a", "bu-mat-ngao-06": "bu_mat_ngao_4d0e05213964d03a8975", "bu-mat-ngao-07": "bu_mat_ngao_4f517c7e403ba965f02a", "bu-mat-ngao-08": "bu_mat_ngao_57f962d65e93b7cdee82", "bu-mat-ngao-09": "bu_mat_ngao_5cb6159929dcc08299cd", "bu-mat-ngao-10": "bu_mat_ngao_8658b2778e32676c3e23", "bu-mat-ngao-11": "bu_mat_ngao_9d03ac2c906979372078", "bu-mat-ngao-12": "bu_mat_ngao_9eb3a59c99d9708729c8", "bu-mat-ngao-13": "bu_mat_ngao_b155fc7ac03f2961702e", "bu-mat-ngao-14": "bu_mat_ngao_b214fd3bc17e2820716f", "bu-mat-ngao-15": "bu_mat_ngao_b3ed84c2b88751d90896", "bu-mat-ngao-16": "bu_mat_ngao_b54ff160cd25247b7d34", "bu-mat-ngao-17": "bu_mat_ngao_b5d785f8b9bd50e309ac", "bu-mat-ngao-18": "bu_mat_ngao_ba328c1db05859060049", "bu-mat-ngao-19": "bu_mat_ngao_cfea85c5b98050de0991", "bu-mat-ngao-20": "bu_mat_ngao_e485deaae2ef0bb152fe", "bu-don-tet-01": "bu_don_tet1884c5eaf8af11f148be", "bu-don-tet-02": "bu_don_tet31f9e997d4d23d8c64c3", "bu-don-tet-03": "bu_don_tet6650b23e8f7b66253f6a", "bu-don-tet-04": "bu_don_tet7212a87c95397c672528", "bu-don-tet-05": "bu_don_tet7794b5fa88bf61e138ae", "bu-don-tet-06": "bu_don_tet8f10507e6d3b8465dd2a", "bu-don-tet-07": "bu_don_tet98275e49630c8a52d31d", "bu-don-tet-08": "bu_don_teta643782d4568ac36f579", "bu-don-tet-09": "bu_don_tetb79570fb4dbea4e0fdaf", "bu-don-tet-10": "bu_don_tetbd0c64625927b079e936", "bu-don-tet-11": "bu_don_tetc845132b2e6ec7309e7f", "bu-don-tet-12": "bu_don_tetcbd01ebe23fbcaa593ea", "bu-don-tet-13": "bu_don_tetceec12822fc7c6999fd6", "bu-don-tet-14": "bu_don_teteb9b28f515b0fceea5a1", "bu-don-tet-15": "bu_don_tetf38733e90eace7f2bebd", "bu-don-tet-16": "bu_don_tetf5f7349909dce082b9cd", "crazy-frog-01": "crazy_frog_33781", "crazy-frog-02": "crazy_frog_33782", "crazy-frog-03": "crazy_frog_33783", "crazy-frog-04": "crazy_frog_33784", "crazy-frog-05": "crazy_frog_33785", "crazy-frog-06": "crazy_frog_33786", "crazy-frog-07": "crazy_frog_33787", "crazy-frog-08": "crazy_frog_33788", "crazy-frog-09": "crazy_frog_33789", "crazy-frog-10": "crazy_frog_33790", "crazy-frog-11": "crazy_frog_33791", "hoang-thuong-meo-01": "hoang_thuong_meo_31795", "hoang-thuong-meo-02": "hoang_thuong_meo_31796", "hoang-thuong-meo-03": "hoang_thuong_meo_31797", "hoang-thuong-meo-04": "hoang_thuong_meo_31798", "hoang-thuong-meo-05": "hoang_thuong_meo_31799", "hoang-thuong-meo-06": "hoang_thuong_meo_31800", "hoang-thuong-meo-07": "hoang_thuong_meo_31801", "hoang-thuong-meo-08": "hoang_thuong_meo_31802", "hoang-thuong-meo-09": "hoang_thuong_meo_31803", "hoang-thuong-meo-10": "hoang_thuong_meo_31804", "hoang-thuong-meo-11": "hoang_thuong_meo_31805", "hoang-thuong-meo-12": "hoang_thuong_meo_31806", "hoang-thuong-meo-13": "hoang_thuong_meo_31807", "hoang-thuong-meo-14": "hoang_thuong_meo_31808", "hoang-thuong-meo-15": "hoang_thuong_meo_31809", "hoang-thuong-meo-16": "hoang_thuong_meo_31810", "hoang-thuong-meo-17": "hoang_thuong_meo_31811", "hoang-thuong-meo-18": "hoang_thuong_meo_31812", "hoang-thuong-meo-19": "hoang_thuong_meo_31813", "hoang-thuong-meo-20": "hoang_thuong_meo_31814", "mimi-neko-01": "mimi_neko_32047", "mimi-neko-02": "mimi_neko_32048", "mimi-neko-03": "mimi_neko_32049", "mimi-neko-04": "mimi_neko_32050", "mimi-neko-05": "mimi_neko_32051", "mimi-neko-06": "mimi_neko_32052", "mimi-neko-07": "mimi_neko_32053", "mimi-neko-08": "mimi_neko_32054", "mimi-neko-09": "mimi_neko_32055", "mimi-neko-10": "mimi_neko_32056", "mimi-neko-11": "mimi_neko_32057", "mimi-neko-12": "mimi_neko_32058", "mimi-neko-13": "mimi_neko_32059", "mimi-neko-14": "mimi_neko_32060", "mimi-neko-15": "mimi_neko_32061", "mimi-neko-16": "mimi_neko_32062", "mimi-neko-17": "mimi_neko_32063", "mimi-neko-18": "mimi_neko_32064", "mimi-neko-19": "mimi_neko_32065", "mimi-neko-20": "mimi_neko_32066", "mimi-neko-21": "mimi_neko_32067", "mimi-neko-22": "mimi_neko_32068", "mimi-neko-23": "mimi_neko_32069", "mimi-neko-24": "mimi_neko_32070", "mimi-neko-5-01": "mimi_neko_5_47740", "mimi-neko-5-02": "mimi_neko_5_47741", "mimi-neko-5-03": "mimi_neko_5_47742", "mimi-neko-5-04": "mimi_neko_5_47743", "mimi-neko-5-05": "mimi_neko_5_47744", "mimi-neko-5-06": "mimi_neko_5_47745", "mimi-neko-5-07": "mimi_neko_5_47746", "mimi-neko-5-08": "mimi_neko_5_47747", "mimi-neko-5-09": "mimi_neko_5_47748", "mimi-neko-5-10": "mimi_neko_5_47749", "mimi-neko-5-11": "mimi_neko_5_47750", "mimi-neko-5-12": "mimi_neko_5_47751", "mimi-neko-5-13": "mimi_neko_5_47752", "mimi-neko-5-14": "mimi_neko_5_47753", "mimi-neko-5-15": "mimi_neko_5_47754", "mimi-neko-5-16": "mimi_neko_5_47755", "mimi-neko-6-01": "mimi_neko_6_49496", "mimi-neko-6-02": "mimi_neko_6_49497", "mimi-neko-6-03": "mimi_neko_6_49498", "mimi-neko-6-04": "mimi_neko_6_49499", "mimi-neko-6-05": "mimi_neko_6_49500", "mimi-neko-6-06": "mimi_neko_6_49501", "mimi-neko-6-07": "mimi_neko_6_49502", "mimi-neko-6-08": "mimi_neko_6_49503", "mimi-neko-6-09": "mimi_neko_6_49504", "mimi-neko-6-10": "mimi_neko_6_49505", "mimi-neko-6-11": "mimi_neko_6_49506", "mimi-neko-6-12": "mimi_neko_6_49507", "mimi-neko-6-13": "mimi_neko_6_49508", "mimi-neko-6-14": "mimi_neko_6_49509", "mimi-neko-6-15": "mimi_neko_6_49510", "mimi-neko-6-16": "mimi_neko_6_49511", "mimi-neko-6-17": "mimi_neko_6_49512", "mimi-neko-6-18": "mimi_neko_6_49513", "mimi-neko-6-19": "mimi_neko_6_49514", "mimi-neko-6-20": "mimi_neko_6_49515", "mimi-neko-6-21": "mimi_neko_6_49516", "mimi-neko-6-22": "mimi_neko_6_49517", "mimi-neko-6-23": "mimi_neko_6_49518", "mimi-neko-6-24": "mimi_neko_6_49519", "meo-meo-meo-01": "meo_meo_meo_02a304fe38bbd1e588aa", "meo-meo-meo-02": "meo_meo_meo_0412f74fcb0a22547b1b", "meo-meo-meo-03": "meo_meo_meo_0ba202ff3ebad7e48eab", "meo-meo-meo-04": "meo_meo_meo_1", "meo-meo-meo-05": "meo_meo_meo_10f31cae20ebc9b590fa", "meo-meo-meo-06": "meo_meo_meo_2a80dedde2980bc65289", "meo-meo-meo-07": "meo_meo_meo_3ae639bb05feeca0b5ef", "meo-meo-meo-08": "meo_meo_meo_3e57c80af44f1d11445e", "meo-meo-meo-09": "meo_meo_meo_3f3a31670d22e47cbd33", "meo-meo-meo-10": "meo_meo_meo_4d16bd4b810e6850311f", "meo-meo-meo-11": "meo_meo_meo_5046aa1b965e7f00264f", "meo-meo-meo-12": "meo_meo_meo_51045c59601c8942d00d", "meo-meo-meo-13": "meo_meo_meo_533c586164248d7ad435", "meo-meo-meo-14": "meo_meo_meo_5a3f5b6267278e79d736", "meo-meo-meo-15": "meo_meo_meo_66ca9d97a1d2488c11c3", "meo-meo-meo-16": "meo_meo_meo_8a1a73474f02a65cff13", "meo-meo-meo-17": "meo_meo_meo_9270952da96840361979", "meo-meo-meo-18": "meo_meo_meo_9703975eab1b42451b0a", "meo-meo-meo-19": "meo_meo_meo_9f8c6dd15194b8cae185", "meo-meo-meo-20": "meo_meo_meo_b2e34abe76fb9fa5c6ea", "meo-meo-meo-21": "meo_meo_meo_b37546287a6d9333ca7c", "meo-meo-meo-22": "meo_meo_meo_bce9b9b485f16caf35e0", "meo-meo-meo-23": "meo_meo_meo_c3f934a408e1e1bfb8f0", "meo-meo-meo-24": "meo_meo_meo_cfd53e8802cdeb93b2dc", "meo-meo-meo-25": "meo_meo_meo_d977dd2ae16f0831517e", "meo-meo-meo-26": "meo_meo_meo_dcf5d3a8efed06b35ffc", "meo-meo-meo-27": "meo_meo_meo_dfd6d78bebce02905bdf", "meo-meo-meo-28": "meo_meo_meo_eb49e914d5513c0f6540", "meo-meo-meo-29": "meo_meo_meo_fccff692cad723897ac6", "quynh-aka-2-01": "quynh_aka_2_21271", "quynh-aka-2-02": "quynh_aka_2_21272", "quynh-aka-2-03": "quynh_aka_2_21273", "quynh-aka-2-04": "quynh_aka_2_21274", "quynh-aka-2-05": "quynh_aka_2_21275", "quynh-aka-2-06": "quynh_aka_2_21276", "quynh-aka-2-07": "quynh_aka_2_21277", "quynh-aka-2-08": "quynh_aka_2_21278", "quynh-aka-2-09": "quynh_aka_2_21279", "quynh-aka-2-10": "quynh_aka_2_21280", "quynh-aka-2-11": "quynh_aka_2_21281", "quynh-aka-2-12": "quynh_aka_2_21282", "quynh-aka-2-13": "quynh_aka_2_21283", "quynh-aka-2-14": "quynh_aka_2_21284", "quynh-aka-2-15": "quynh_aka_2_21285", "quynh-aka-2-16": "quynh_aka_2_21286", "troc-trang-01": "troc_trang_46952", "troc-trang-02": "troc_trang_46953", "troc-trang-03": "troc_trang_46954", "troc-trang-04": "troc_trang_46955", "troc-trang-05": "troc_trang_46956", "troc-trang-06": "troc_trang_46957", "troc-trang-07": "troc_trang_46958", "troc-trang-08": "troc_trang_46959", "troc-trang-09": "troc_trang_46960", "troc-trang-10": "troc_trang_46961", "troc-trang-11": "troc_trang_46962", "troc-trang-12": "troc_trang_46963", "zapy-do-tri-01": "zapy_do_tri_1342e32ade6f37316e7e", "zapy-do-tri-02": "zapy_do_tri_1391edf9d0bc39e260ad", "zapy-do-tri-03": "zapy_do_tri_1c66e50ed84b3115685a", "zapy-do-tri-04": "zapy_do_tri_2cdad7b2eaf703a95ae6", "zapy-do-tri-05": "zapy_do_tri_2ddcdab4e7f10eaf57e0", "zapy-do-tri-06": "zapy_do_tri_5bccaaa497e17ebf27f0", "zapy-do-tri-07": "zapy_do_tri_76be83d6be9357cd0e82", "zapy-do-tri-08": "zapy_do_tri_a155593d64788d26d469", "zapy-do-tri-09": "zapy_do_tri_a2fd549569d0808ed9c1", "zapy-do-tri-10": "zapy_do_tri_b0804fe872ad9bf3c2bc", "zapy-do-tri-11": "zapy_do_tri_e5eb11832cc6c5989cd7", "zapy-do-tri-12": "zapy_do_tri_f5eb0f8332c6db9882d7" };
function resolveStickerId(id) {
  if (!id) return undefined;
  const resolved = legacyStickerIds[id] || id;
  return chatStickers.find(item => item.id === resolved);
}

// per-sticker emotion/intent tags keyed by sticker id — powers the
// suggestion bar: typing "sorry" finds every sticker tagged "sorry" across packs
const chatStickerTags = {"ami_43516": ["2a"], "ami_43528": [], "ami_45384": ["ăn", "yummy", "no", "ngon"], "bu_don_tet1884c5eaf8af11f148be": ["cau dua du xai", "đùa"], "bu_don_tet31f9e997d4d23d8c64c3": ["thuqngthuong", "thương"], "bu_don_tet7794b5fa88bf61e138ae": ["xin", "chao", "chào"], "bu_don_tet8f10507e6d3b8465dd2a": ["cam", "cảm ơn", "qn"], "bu_don_tet98275e49630c8a52d31d": ["phat tai", "phát tài", "phat loc", "phát lộc"], "bu_don_teta643782d4568ac36f579": ["chot", "chốt"], "bu_don_tetb79570fb4dbea4e0fdaf": ["ha ha", "cười", "haha"], "bu_don_tetbd0c64625927b079e936": ["da", "rồi"], "bu_don_tetceec12822fc7c6999fd6": ["ma dao", "thanh cong"], "bu_don_teteb9b28f515b0fceea5a1": ["chuc mung", "chúc mừng", "nam moi", "năm mới"], "bu_don_tetf5f7349909dce082b9cd": ["li xi di", "lì xì"], "bu_mat_ngao_1965524a6e0f8751de1e": ["met", "mệt", "mol"], "bu_mat_ngao_1a8828a714e2fdbca4f3": ["ha ha", "cười", "haha"], "bu_mat_ngao_57f962d65e93b7cdee82": ["nín", "im lặng", "nin", "im đi"], "bu_mat_ngao_5cb6159929dcc08299cd": ["hi", "cười", "chào"], "bu_mat_ngao_b155fc7ac03f2961702e": ["thank you", "cảm ơn", "thanks"], "bu_mat_ngao_ba328c1db05859060049": ["giận", "tức giận", "angry", "no", "không"], "cocomong_27180": ["thanks", "cảm ơn"], "cocomong_27189": ["imi"], "cocomong_27193": ["i:r0.s-", "(sx)"], "cot_song_zookiz_48097": ["woohooo", "vui", "hò hét"], "cot_song_zookiz_48102": ["2poo6n", "yesn't"], "cot_song_zookiz_48109": ["bong"], "gau_dut_canh_cut04d4838dbfc856960fd9": ["ha", "cười", "haha"], "gau_dut_canh_cut307ab2238e6667383e77": ["merry", "christmas"], "gau_dut_canh_cut74ebffb2c3f72aa973e6": ["hao"], "gau_dut_canh_cutb9c53f9c03d9ea87b3c8": ["da!!"], "gau_dut_canh_cutbfbb23e21fa7f6f9afb6": ["dau ro!"], "gau_dut_canh_cutcdf04da971ec98b2c1fd": ["cam on", "cảm ơn"], "ho_beo_hang_ngay_01_49774": ["yêu", "thương", "love", "bine"], "hoang_thuong_meo_31796": ["tao la sat thi", "votinh"], "hoang_thuong_meo_31799": ["nghiet nga"], "hoang_thuong_meo_31800": ["timtaodauquaman"], "hoang_thuong_meo_31803": ["coi ching chuy", "coi chừng"], "hoang_thuong_meo_31804": ["cang ngaycang dep"], "hoang_thuong_meo_31805": ["om"], "hoang_thuong_meo_31806": ["xin"], "hoang_thuong_meo_31807": ["vinhbiet"], "hoang_thuong_meo_31808": ["ok, pm fine"], "hoang_thuong_meo_31809": ["ke tui!"], "hoang_thuong_meo_31811": ["noi nghe coi"], "hoang_thuong_meo_31812": ["mit mit qua"], "hoang_thuong_meo_31814": ["kho 0"], "kim_yim_nong_nay_46668": ["dao"], "kim_yim_nong_nay_46683": ["blabl", "ablae", "blab", "abla", "labla", "labl", "ablabi", "lablal"], "luci_daisy_9bb876184a5da303fa4c": ["yes", "có"], "meo_meo_meo_0ba202ff3ebad7e48eab": ["da!!"], "meo_meo_meo_3ae639bb05feeca0b5ef": ["khongg"], "meo_meo_meo_66ca9d97a1d2488c11c3": ["tuca"], "meo_meo_meo_8a1a73474f02a65cff13": ["hihi", "cười", "haha"], "meo_meo_meo_9703975eab1b42451b0a": ["birthday!", "sinh nhật", "happy", "vui"], "meo_meo_meo_b2e34abe76fb9fa5c6ea": ["ha", "cười", "haha"], "meo_meo_meo_b37546287a6d9333ca7c": ["clgt??"], "meo_meo_meo_d977dd2ae16f0831517e": ["he"], "meo_meo_meo_dcf5d3a8efed06b35ffc": ["thank", "you"], "meo_meo_meo_dfd6d78bebce02905bdf": ["moyl"], "mimi_neko_32052": ["chu", "chou"], "mimi_neko_32053": ["sorry", "xin lỗi"], "mimi_neko_32057": ["hahaha", "cười", "haha", "hahaa", "hasaa", "hanaa", "halaha", "ha"], "mimi_neko_32058": ["loveyou", "yêu", "love"], "mimi_neko_32060": ["good!", "tốt"], "mimi_neko_32061": ["yes", "có"], "mimi_neko_32064": ["night", "đêm", "ngủ", "good", "tốt"], "mimi_neko_32070": ["dangtoi!", "dangtoii", "dangtoi", "dang to!!"], "mimi_neko_5_47741": ["thuong thurong", "thương", "thuong thuong", "thurongthurong", "treong thuong", "tng tho"], "mimi_neko_5_47742": ["nhamnham", "nhamnham-", "nhamnh&m-", "nho"], "mimi_neko_5_47743": ["theo voi", "theovoi", "theo vdi", "cho"], "mimi_neko_5_47744": ["ăn", "ăn không", "mời ăn", "an hem", "an hem???", "anhem999"], "mimi_neko_5_47747": ["6la la", "6 la la", "olala", "ola la"], "mimi_neko_5_47748": ["tra dep", "tr&dép", "tr&dep", "tra dép", "ve!!!", "vo!!!", "vell!"], "mimi_neko_5_47750": ["ciruuuuu", "cruuuuu", "cruuuuu !"], "mimi_neko_5_47751": ["kekeke", "kke"], "mimi_neko_5_47752": ["lanhtrongtim", "lanh trong tim", "lanhtrong", "lanh trong", "lanhtrong tim", "tim", "lạnh", "rét", "cold"], "mimi_neko_6_49515": ["q."], "mimi_neko_couple_46320": ["mai", "iuo", "mail", "eeeeeee", "eeeeee", "eeeecee", "eeeeeeey"], "mimi_neko_couple_46323": ["yeahhh", "có", "yes"], "mimi_neko_couple_46325": ["hong bé oi", "hong be oi", "hong béoi", "hong bée oi"], "mimi_neko_couple_46326": ["liu liu-", "liu"], "mimi_neko_couple_46330": ["fighting!", "đánh nhau"], "mimi_neko_couple_46331": ["day di", "aydi", "paydi"], "mimi_neko_couple_46332": ["night", "đêm", "ngủ", "good", "tốt"], "mimi_neko_couple_46337": ["hello~", "chào", "xin chào", "ello~", "hello"], "pikalong_27446": ["song", "ma", "cuoc"], "pikalong_27447": ["duong", "day"], "pikalong_27449": ["ha", "cười", "haha"], "pikalong_27451": ["like"], "pikalong_27452": ["no", "không"], "pikalong_27453": ["dislike"], "piyomaru_2d6ce2c7de8237dc6e93": ["cam o'n"], "piyomaru_4894863fba7a53240a6b": ["chat!"], "piyomaru_4b128cb9b0fc59a200ed": ["ok", "okay"], "piyomaru_87204d8b71ce9890c1df": ["khóc", "crying", "huhu huhu"], "piyomaru_b90667ad5be8b2b6ebf9": ["hi hi"], "piyomaru_e428398305c6ec98b5d7": ["cham"], "piyomaru_2_21232": ["ha", "cười", "haha", "cha"], "piyomaru_2_21239": ["you"], "piyomaru_2_21244": ["happh", "happ?", "happm", "happi"], "piyomaru_2_21251": ["night", "đêm", "ngủ", "good", "tốt"], "piyomaru_2_21254": ["giận", "tức giận", "angry", "go"], "quynh_aka_2_21272": ["nam"], "quynh_aka_2_21273": ["bi ton", "thay", "thuong", "thương", "cam", "cảm ơn"], "quynh_aka_2_21277": ["khong ?", "dam"], "quynh_aka_2_21278": ["bi", "di"], "quynh_aka_2_21279": ["chuyen nho"], "quynh_aka_2_21286": ["cai", "om", "na"], "tieu_yeu_nam_472": ["buon chan!", "iu luon", "tan"], "tieu_yeu_nam_473": ["chu an", "men"], "tieu_yeu_nam_475": ["pho..pho.", "pho.", "pho..pho", "pho..!"], "tieu_yeu_nam_476": ["thik thi chiu!"], "tieu_yeu_nam_478": ["nhau deee!", "deee!", "nhau"], "tieu_yeu_nam_480": ["lam gi nhao?"], "tieu_yeu_nam_481": ["ye"], "tieu_yeu_nam_482": ["clap"], "tieu_yeu_nam_485": ["kho"], "tieu_yeu_nam_486": ["liu!", "li!"], "tieu_yeu_nam_487": ["vui @ue!"], "tieu_yeu_nam_488": ["go go", "go"], "tieu_yeu_nam_489": ["giận", "tức giận", "angry", "1000dien", "100 dien"], "tieu_yeu_nam_490": ["thik", "we!"], "tieu_yeu_nam_491": ["tho.", "pho."], "tieu_yeu_nam_493": ["khóc", "crying", "huhhu"], "tieu_yeu_nam_495": ["dzot le", "dzot", "t le", "te"], "tieu_yeu_nam_496": ["uc che", "wa dii!", "wa diii", "wa dii"], "tieu_yeu_nam_497": ["binh muc we!", "binh muc we"], "tieu_yeu_nam_498": ["lu!"], "tieu_yeu_nam_499": ["ai lai kit!"], "tieu_yeu_nam_500": ["oppa! zalo, xi tai"], "tieu_yeu_nam_501": ["hey", "yaa"], "tieu_yeu_nam_502": ["xin loi mo!", "xin lỗi"], "tieu_yeu_nam_503": ["d20"], "tieu_yeu_nam_504": ["nghi lem!!!", "nghi lem"], "tieu_yeu_nam_525": ["chut", "chut..."], "tieu_yeu_nu_505": ["bye", "tạm biệt"], "tieu_yeu_nu_506": ["giam can", "giam", "thau", "can"], "tieu_yeu_nu_507": ["co 1 uoc", "ao"], "tieu_yeu_nu_511": ["lau we a!"], "tieu_yeu_nu_512": ["khe!"], "tieu_yeu_nu_514": ["khac!"], "tieu_yeu_nu_515": ["khóc", "crying", "ho ho ho", "ho hy ho"], "tieu_yeu_nu_517": ["zalo", "dzo", "la"], "tieu_yeu_nu_518": ["i chiu!", "i' chiu!"], "tieu_yeu_nu_519": ["chut...", "chut."], "tieu_yeu_nu_520": ["choi lun!", "choi i", "choi l", "un!", "tun!"], "tonton_friends04f78a47b6025f5c0613": ["ha", "cười", "haha"], "tonton_friends0ad98969b52c5c72053d": ["ion"], "tonton_friends11c59b75a7304e6e1721": ["sorry", "xin lỗi"], "tonton_friends3707bcb780f269ac30e3": ["birthday", "sinh nhật", "happy", "vui"], "tonton_friends39a94a1a765f9f01c64e": ["good", "tốt"], "tonton_friends456c37df0b9ae2c4bb8b": ["yêu", "thương", "love"], "tonton_friends5f8bd23bee7e07205e6f": ["b>>"], "troc_trang_46955": ["nhat", "roi", "ban"], "troc_trang_46958": ["gi", "ua", "zo?"], "troc_trang_46960": ["adou"], "troc_trang_46961": ["toang"], "troc_trang_46962": ["khum", "bit"], "troc_trang_46963": ["nai xir"], "usagyuuun_hay_ra_de_47154": ["ha ha ha", "cười", "haha", "ha ha", "ha"], "usagyuuun_hay_ra_de_47157": ["toi lien !!", "toi lien!!"], "usagyuuun_hay_ra_de_47158": ["lam sao gio?", "lam sao gio ?"], "usagyuuun_hay_ra_de_47162": ["so que", "que"], "usagyuuun_hay_ra_de_47167": ["no vai"], "zapy_do_tri_1342e32ade6f37316e7e": ["toi cong chien"], "zapy_do_tri_1391edf9d0bc39e260ad": ["shin lui"], "zapy_do_tri_1c66e50ed84b3115685a": ["mon nha"], "zapy_do_tri_2cdad7b2eaf703a95ae6": ["do"], "zapy_do_tri_2ddcdab4e7f10eaf57e0": ["etoet"], "zapy_do_tri_5bccaaa497e17ebf27f0": ["hetnuoocham"], "zapy_do_tri_76be83d6be9357cd0e82": ["okayyy", "ok"], "zapy_do_tri_a155593d64788d26d469": ["ula troi"], "zapy_do_tri_a2fd549569d0808ed9c1": ["j zi chai"], "zapy_do_tri_e5eb11832cc6c5989cd7": ["cham kem"], "zapy_do_tri_f5eb0f8332c6db9882d7": ["khum"], "zapy_thanh_am_tieng_viet_0143d722ea6703395a76": ["duoo cia ne"], "zapy_thanh_am_tieng_viet_30c5dfa4e2e10bbf52f0": ["cai chi rha?"], "zapy_thanh_am_tieng_viet_3940d021ed64043a5d75": ["say", "het"], "zapy_thanh_am_tieng_viet_3d4dd32cee6907375e78": ["goi", "xong"], "zapy_thanh_am_tieng_viet_58d6b5b788f261ac38e3": ["de", "@ue"], "zapy_thanh_am_tieng_viet_69fc859db8d8518608c9": ["chu", "choa"], "zapy_thanh_am_tieng_viet_728fa0ee9dab74f52dba": ["chua", "chữa", "an", "com"], "zapy_thanh_am_tieng_viet_7d159574a831416f1820": ["day", "chiu", "wong"], "zapy_thanh_am_tieng_viet_88ff589e65db8c85d5ca": ["gii"], "zapy_thanh_am_tieng_viet_9f304c517114984ac105": ["trom viaa"], "zapy_thanh_am_tieng_viet_c60817692a2cc3729a3d": ["qua", "hoa", "@u!"], "zapy_thanh_am_tieng_viet_e99a02fb3fbed6e08faf": ["dang"], "mimi_neko_5_47745": ["ban la", "ban l", "ban", "nha", "nhat", "nha7", "la", "ba"], "mimi_neko_6_49519": ["y2"], "mimi_neko_couple_46328": ["thankyou", "thank", "kou"], "mimi_neko_couple_46329": ["oke!"], "mimi_neko_couple_46334": ["xucdna", "xucana", "xu", "xucg"], "mimi_neko_couple_46338": ["che!"], "piyomaru_2_21231": ["gooa"], "tieu_yeu_nam_474": ["troi oi", "troi 0i"], "tieu_yeu_nam_479": ["men oi!"], "tieu_yeu_nam_483": ["m nn!"], "tieu_yeu_nam_492": ["khia", "khua"], "tieu_yeu_nu_508": ["chet ne"], "tieu_yeu_nu_509": ["ha", "cười", "haha", "buol", "ma", "mai"], "tieu_yeu_nu_513": ["giận", "tức giận", "angry", "cai gi", "cai"], "tieu_yeu_nu_516": ["chut!"], "usagyuuun_hay_ra_de_47165": ["jo"], "usagyuuun_hay_ra_de_47166": ["ya"], "ami_43517": ["khóc", "crying", "suýt nữa thì khóc"], "ami_43522": ["khóc", "crying"], "ami_43525": [], "ami_43551": ["cười", "haha"], "mimi_neko_32065": ["khóc", "crying"], "bu_mat_ngao_b3ed84c2b88751d90896": ["khóc", "crying"], "piyomaru_2_21246": ["khóc", "crying"], "bu_mat_ngao_4f517c7e403ba965f02a": ["giận", "tức giận", "angry"], "piyomaru_6fffa4549811714f2800": ["giận", "tức giận", "angry"], "piyomaru_0f26c98df5c81c9645d9": ["buồn", "sad"], "piyomaru_2_21252": ["giận", "tức giận", "angry"], "ami_43526": ["yêu", "thương", "love"], "bu_mat_ngao_b214fd3bc17e2820716f": ["yêu", "thương", "love"], "luci_daisy_a2d672764e33a76dfe22": ["yêu", "thương", "love"], "mimi_neko_32048": ["yêu", "thương", "love"], "tonton_friendsdcf35a4366068f58d617": ["yêu", "thương", "love"], "ami_45351": ["ăn", "yummy", "no"]};
// build the element for a sticker; multi-frame pack files are horizontal sprite
// sheets (N frames of 130x130) — rendered as a span with animated background-position
let stickerSpriteSeq = 0;
function makeStickerImage(sticker, className, withTitle = true) {
  if (sticker.frames > 1) {
    const el = document.createElement('span');
    el.className = className + ' sticker-sprite';
    if (withTitle) el.title = sticker.label;
    const name = `sticker-sprite-${sticker.frames}f`;
    if (!document.getElementById(name)) {
      // px-based sweep: background-position-x goes 0 → -(frames * frame-size),
      // so steps(frames) lands exactly on each frame boundary
      const style = document.createElement('style');
      style.id = name;
      style.textContent = `@keyframes ${name}{from{background-position-x:0}to{background-position-x:calc(-1 * var(--frames) * var(--fs,32px))}}`;
      document.head.appendChild(style);
    }
    el.style.backgroundImage = `url("${sticker.src}")`;
    el.style.setProperty('--frames', sticker.frames);
    el.style.animation = `${name} ${Math.max(0.8, sticker.frames * 0.08)}s steps(${sticker.frames}) infinite`;
    return el;
  }
  const image = document.createElement('img');
  image.className = className;
  image.src = sticker.src;
  image.alt = sticker.label;
  if (withTitle) image.title = sticker.label;
  image.draggable = false;
  return image;
}
let giphyApiKey = '';
const giphyApiBase = 'https://api.giphy.com/v1/gifs';
let currentUser = null;
let currentProfile = null;
let currentRoomCode = null;
let currentRoomMeta = null;
let accountDeleted = false;
let seasonalRefreshTimer = null;
const tabId = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2);
let profileUnsubscribe = null;
let roomHistoryUnsubscribe = null;
let roomListRequest = 0;
let adminUsersUnsubscribe = null;
let roomListeners = [];
let pendingJoinCode = null;
let autoJoinAttempted = false;
let currentMedia = null;
let isApplyingRemote = false;
let hlsTransitionRecovery = null;
let syncTimer = null;
let activityTimer = null;
let playbackNoticeClockTimer = null;
let playbackActivityTimer = null;
let mediaTitleMilestone = 0;
let mediaTitleMilestoneMedia = null;
let playbackWasPaused = false;
let recentSeekAt = 0;
let typingSnapshot = null;
let typingExpiryTimer = null;
let typingStopTimer = null;
let typingRefreshTimer = null;
let typingActive = false;
let typingLastWrite = 0;
let playlists = {};
let playlistPaths = {};
let playlistSourceIds = {};
let activePlaylistId = '';
let activePlaylistIndex = -1;
let playlistAutoPlay = false;
let playlistFailedItemKeys = new Set();
let playlistShuffle = false;
let historyItems = [];
let roomMemberNames = {};
let roomSeenState = {}; // uid -> { name, at } — last message timestamp each member has seen
let replyDraft = null;
let knownMessageIds = new Set();
let messagesInitialized = false;
let knownReactionIds = new Set();
let reactionsInitialized = false;
let chatNotificationsEnabled = localStorage.getItem('rap-dem-chat-notifications') === 'true';
const fullscreenChatAlwaysVisibleKey = 'rap-dem-fullscreen-chat-always-visible';
let fullscreenChatAlwaysVisible = false;
let fullscreenChatPreferenceInitialized = false;
let fullscreenChatPreferenceSaveRequest = 0;
let fullscreenClockVisible = false;
let fullscreenClockPreferenceSaveRequest = 0;

const authView = document.getElementById('auth-view');
const pendingView = document.getElementById('pending-view');
const suspendedView = document.getElementById('suspended-view');
const lobbyView = document.getElementById('lobby-view');
const roomView = document.getElementById('room-view');
const authError = document.getElementById('auth-error');
const adminPanel = document.getElementById('admin-panel');
const adminButton = document.getElementById('admin-button');
const adminEventControl = document.getElementById('admin-event-control');
const adminEventMode = document.getElementById('admin-event-mode');
const roomList = document.getElementById('rooms-list');
const joinPasswordModal = document.getElementById('join-password-modal');
const themeSelects = [document.getElementById('settings-theme-select')];
const languageSelects = [document.getElementById('settings-language-select')];
const chatFontSelect = document.getElementById('chat-font-select');
const chatSizeSelect = document.getElementById('settings-chat-size');
const fullscreenChatSizeSelect = document.getElementById('settings-fullscreen-chat-size');
const chatNotificationButton = document.getElementById('chat-notification-button');
const layoutApp = roomView.querySelector('.app');
const layoutSplitter = document.getElementById('layout-splitter');
const sidebarWidthStoragePrefix = 'rap-dem-sidebar-width:';
const legacySidebarWidthStorageKey = 'rap-dem-sidebar-width';
const minSidebarWidth = 260;
let sidebarWidth = Number(localStorage.getItem(legacySidebarWidthStorageKey)) || 330;
let resizePointerId = null;
let currentLanguage = localStorage.getItem('rap-dem-language') === 'en' ? 'en' : 'vi';
const themeColors = { dark:'#090a10',light:'#eef1f5',blue:'#07111f',pink:'#1b0b14',red:'#190909' };
const chatFontFamilies = {
  default: '"DM Sans",sans-serif',
  arial: 'Arial,sans-serif',
  georgia: 'Georgia,serif',
  mono: '"Courier New",monospace'
};
const englishTranslations = {
  'Đàm thoại':'Talk',
  'Ngôn ngữ':'Language',
  'Cài đặt':'Settings',
  'Giao diện':'Appearance',
  'Cỡ chữ':'Font size',
  'Toàn màn hình':'Fullscreen',
  'Cỡ chữ ô chat':'Chat font size',
  'Hiển thị ô chat':'Show chat',
  'Hiển thị đồng hồ':'Show clock',
  'Không thể lưu cài đặt chat.':'Could not save chat settings.',
  'Đăng nhập để lưu cài đặt đồng hồ.':'Sign in to save the clock setting.',
  'Không thể lưu cài đặt đồng hồ.':'Could not save the clock setting.',
  'Đăng nhập để lưu cài đặt chat.':'Sign in to save chat settings.',
  'Trả lời':'Reply to',
  'Đóng':'Close',
  'Đăng nhập để tạo hoặc tham gia phòng xem cùng.':'Sign in to create or join a watch room.',
  'Tài khoản':'Account',
  'Đăng nhập phòng':'Join a room',
  'Chọn tên hiển thị để chat và đồng bộ':'Choose a display name for chat and sync',
  'Ví dụ: Linh':'For example: Alex',
  'Đăng nhập':'Sign in',
  'Tạo tài khoản':'Create account',
  'Mật khẩu':'Password',
  'Quên mật khẩu?':'Forgot password?',
  'Tên hiển thị':'Display name',
  'Mật khẩu (ít nhất 6 ký tự)':'Password (at least 6 characters)',
  'Tài khoản đang chờ duyệt':'Account pending approval',
  'Admin hoặc moderator cần kích hoạt tài khoản của bạn trước khi truy cập phòng xem.':'An admin or moderator must approve your account before you can access watch rooms.',
  'Tài khoản đã bị tạm dừng':'Account suspended',
  'Hãy liên hệ admin hoặc moderator để được kích hoạt lại.':'Contact an admin or moderator to reactivate your account.',
  'Đăng xuất':'Sign out',
  'Quản trị':'Admin',
  'Chọn phòng xem':'Choose a room',
  'Tạo phòng mới':'Create a room',
  'Tên phòng':'Room name',
  'Mật khẩu phòng (không bắt buộc)':'Room password (optional)',
  'Tạo phòng':'Create room',
  'Vào bằng mã':'Join with a code',
  'Mã phòng':'Room code',
  'Vào phòng':'Join room',
  'Phòng đã truy cập':'Recently visited rooms',
  'Chọn theme':'Choose theme',
  'Ngày sinh':'Date of birth',
  'Thông tin':'Profile',
  'Thông tin tài khoản':'Account details',
  'Quản lý tên hiển thị, ngày sinh và mật khẩu.':'Manage your display name, birthday, and password.',
  'Nhập mật khẩu hiện tại để xác nhận danh tính.':'Enter your current password to verify your identity.',
  'Nhập lại mật khẩu mới':'Confirm new password',
  'Lưu thông tin':'Save',
  'Đổi mật khẩu':'Change password',
  'Chào mừng đến phòng xem!':'Welcome to the watch room!',
  'Chưa có video':'No video selected',
  'Thêm liên kết YouTube hoặc HLS để bắt đầu':'Add a YouTube or HLS link to get started',
  'Thêm video':'Add video',
  'Đã thêm video vào playlist.':'Video added to playlist.',
  'Hãy chọn playlist để thêm video.':'Choose a playlist to add this video.',
  'Không thể thêm video vào playlist.':'Could not add the video to the playlist.',
  'Đang phát':'Now playing',
  'Chọn reaction':'Choose a reaction',
  'Chọn cảm xúc':'Choose a reaction',
  'Về trang chủ':'Go home',
  'Đã kết nối':'Connected',
  'Đang kết nối':'Connecting',
  'Mất kết nối':'Disconnected',
  'Người đang online':'Users online',
  'Tắt đèn':'Turn off the lights',
  'Bật đèn':'Turn on the lights',
  'Toàn màn hình':'Fullscreen',
  'Điều chỉnh kích thước khung chat':'Resize chat panel',
  'Kéo để thay đổi kích thước khung chat':'Drag to resize the chat panel',
  'Phòng xem':'Watch room',
  'Sửa tên phòng':'Rename room',
  'Xem hoặc đổi mật khẩu phòng':'View or change room password',
  'Xoá phòng':'Delete room',
  'Sao chép mã phòng':'Copy room link',
  'Mã':'Code',
  'Chat':'Chat',
  'Playlists':'Playlists',
  'History':'History',
  'Tin nhắn được lưu trong phòng':'Messages are saved in this room',
  'Chào':'Hello',
  'Đang trả lời':'Replying to',
  'Huỷ trả lời':'Cancel reply',
  'Kiểu chữ chat':'Chat font',
  'Cỡ chữ chat':'Chat font size',
  'Bật thông báo tin nhắn':'Enable chat notifications',
  '🔔 Thông báo':'🔔 Notifications',
  '🔔 Đang bật':'🔔 Enabled',
  '🔕 Bị chặn':'🔕 Blocked',
  '☺':'☺',
  'Nhắn tin...':'Type a message...',
  'Gửi':'Send',
  'Chọn icon chat':'Choose chat emoji',
  'Chọn playlist':'Choose a playlist',
  'Tạo playlist':'Create playlist',
  'Cài đặt playlist':'Playlist settings',
  'Phát playlist':'Play playlist',
  'Bật/tắt shuffle':'Toggle shuffle',
  'Video tiếp theo':'Next video',
  'Tìm video...':'Search videos...',
  'Chưa có playlist':'No playlists yet',
  'Chưa có playlist nào.':'No playlists yet.',
  'Không có video phù hợp.':'No matching videos.',
  'Xoá khỏi playlist':'Remove from playlist',
  'Phát video':'Play video',
  'Sửa tên video':'Rename video',
  'Sửa video':'Edit video',
  'Link video':'Video link',
  'Đã cập nhật video.':'Video updated.',
  'Tên playlist':'Playlist name',
  'Tên video':'Video name',
  'Đã cập nhật tên video.':'Video name updated.',
  'Không thể cập nhật tên video.':'Could not rename the video.',
  'Playlist này chưa có video.':'This playlist has no videos.',
  'Không thể xoá video khỏi playlist.':'Could not remove the video from the playlist.',
  'Không thể xoá playlist.':'Could not delete the playlist.',
  'Không thể tự phát video trong playlist.':'Could not autoplay the playlist video.',
  'Không thể phát video nào trong playlist.':'Could not play any videos in this playlist.',
  'Video lỗi, đang chuyển sang video tiếp theo.':'Video failed. Skipping to the next one.',
  'Chưa có lịch sử phát.':'No playback history yet.',
  'Luồng trực tiếp':'Live stream',
  'Quản trị tài khoản':'Account administration',
  'Nền sự kiện':'Event theme',
  'Chỉ xem trước trên trình duyệt admin này.':'Preview applies only in this admin browser.',
  'Tự động':'Automatic',
  'Tắt (ngày thường)':'Off (regular appearance)',
  'Xem trước sự kiện':'Event previews',
  'Thử khôi phục âm thanh HLS khi chuyển đoạn':'Try HLS audio recovery at transitions',
  'Tự động bật và lưu theo tài khoản trong RTDB; video có thể khựng ngắn khi chuyển đoạn.':'Automatically enabled and saved per account in RTDB; playback may pause briefly at transitions.',
  'Không thể khôi phục video. Hãy tải lại trang.':'Could not recover the video. Please reload the page.',
  'Giáng sinh':'Christmas',
  'Đếm ngược năm mới dương lịch':'New Year Countdown',
  'Chào năm mới dương lịch':'New Year Celebration',
  'Chúc mừng năm mới':'Happy New Year',
  'Chúc bạn một năm mới rực rỡ!':'Wishing you a bright new year!',
  'Đếm ngược đến năm mới':'Counting down to the new year',
  'Đếm ngược đến Tết Nguyên Đán':'Counting down to the Lunar New Year',
  'Ngày':'Days',
  'Giờ':'Hours',
  'Phút':'Minutes',
  'Giây':'Seconds',
  'Tết':'Lunar New Year Countdown',
  'Chào Tết Nguyên Đán':'Lunar New Year Celebration',
  'Giao thừa Tết':'Lunar New Year’s Eve Fireworks',
  'Halloween':'Halloween',
  'Valentine':'Valentine’s Day',
  'Quốc tế Phụ nữ 8/3':'International Women’s Day (Mar 8)',
  'Phụ nữ Việt Nam 20/10':'Vietnamese Women’s Day (Oct 20)',
  'Giải phóng miền Nam 30/4':'Reunification Day (Apr 30)',
  'Ngày Thương binh - Liệt sĩ 27/7':'Vietnamese War Invalids and Martyrs’ Day (Jul 27)',
  'Đời đời ghi nhớ công ơn các anh hùng liệt sĩ':'Forever remembering the sacrifice of fallen heroes',
  'Quốc khánh 2/9':'Vietnam National Day (Sep 2)',
  'Sinh nhật':'Birthday',
  'Mật khẩu phòng':'Room password',
  'Phòng này yêu cầu mật khẩu để vào.':'This room requires a password.',
  'Mật khẩu':'Password',
  'Hủy':'Cancel',
  'Vào phòng':'Join room',
  'Chỉ trưởng phòng và admin xem được mật khẩu.':'Only the room owner and admins can view the password.',
  'Mật khẩu hiện tại':'Current password',
  'Mật khẩu mới':'New password',
  'Để trống để bỏ mật khẩu':'Leave blank to remove the password',
  '👁 Hiện mật khẩu':'👁 Show password',
  'Sao chép':'Copy',
  'Đặt mật khẩu mới':'Set a new password',
  'Đóng':'Close',
  'Lưu mật khẩu':'Save password',
  'Tên mới sẽ hiển thị cho mọi người trong phòng.':'The new name will be visible to everyone in the room.',
  'Lưu tên':'Save name',
  'Chỉ lưu ngày và tháng để tạo giao diện sinh nhật hằng năm.':'Only the month and day are saved for the annual birthday theme.',
  'Lưu':'Save',
  'Playlist':'Playlist',
  'Chỉ trưởng phòng hoặc admin có thể thay đổi.':'Only the room owner or an admin can make changes.',
  'Xoá playlist':'Delete playlist',
  'Liên kết':'Link',
  'YouTube hoặc liên kết phát trực tiếp M3U8':'YouTube or M3U8 livestream link',
  'Tùy chọn':'Optional',
  'Thêm vào playlist':'Add to playlist',
  'Không thêm':'Do not add',
  'Đã sao chép':'Copied',
  'Email này đã được đăng ký.':'This email is already registered.',
  'Email không hợp lệ.':'Invalid email address.',
  'Email hoặc mật khẩu không đúng.':'Incorrect email or password.',
  'Mật khẩu phải có ít nhất 6 ký tự.':'Password must be at least 6 characters.',
  'Chưa bật Email/Password trong Firebase Auth.':'Email/Password sign-in is not enabled in Firebase Auth.',
  'Vui lòng nhập tên hiển thị.':'Please enter a display name.',
  'Vui lòng nhập email hợp lệ để đặt lại mật khẩu.':'Enter a valid email address to reset your password.',
  'Nếu email này đã đăng ký, hướng dẫn đặt lại mật khẩu sẽ được gửi đến hộp thư.':'If this email is registered, password reset instructions will be sent.',
  'Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại.':'Could not send the password reset email. Please try again.',
  'Tài khoản này đã bị xoá.':'This account has been deleted.',
  'Đã xoá hồ sơ tài khoản.':'Account profile deleted.',
  'Bạn chưa truy cập phòng nào.':'You have not visited any rooms yet.',
  'Không thể tải phòng đã truy cập.':'Could not load recently visited rooms.',
  'Vào →':'Join →',
  'Vui lòng đặt tên phòng.':'Please enter a room name.',
  'Không tạo được mã phòng.':'Could not generate a room code.',
  'Không tạo được phòng.':'Could not create the room.',
  'Không tìm thấy phòng này.':'Room not found.',
  'Không thể mở phòng.':'Could not open the room.',
  'Mật khẩu phòng không đúng.':'Incorrect room password.',
  'Không thể tham gia phòng.':'Could not join the room.',
  'Phòng đã bị xoá.':'This room has been deleted.',
  'Bạn không có quyền xoá phòng này.':'You do not have permission to delete this room.',
  'Tin nhắn và video sẽ bị xoá.':'Messages and videos will be deleted.',
  'Bạn không có quyền sửa tên phòng.':'You do not have permission to rename this room.',
  'Vui lòng nhập tên phòng.':'Please enter a room name.',
  'Đã đổi tên phòng':'Room renamed.',
  'Không thể đổi tên phòng.':'Could not rename the room.',
  'Chỉ trưởng phòng mới có thể xem mật khẩu.':'Only the room owner can view the password.',
  'Đang tải thông tin mật khẩu...':'Loading password information...',
  'Mật khẩu chỉ hiển thị với trưởng phòng và admin.':'The password is only visible to the room owner and admins.',
  'Phòng được tạo trước đây nên mật khẩu cũ không thể khôi phục. Hãy đặt mật khẩu mới.':'This room predates password recovery, so its old password cannot be retrieved. Set a new password.',
  'Phòng hiện chưa đặt mật khẩu. Bạn có thể đặt mật khẩu mới hoặc để trống để giữ phòng công khai.':'This room has no password. Set one, or leave it blank to keep the room public.',
  'Không thể tải mật khẩu phòng.':'Could not load the room password.',
  '👁 Ẩn mật khẩu':'👁 Hide password',
  'Đã sao chép mật khẩu phòng.':'Room password copied.',
  'Không thể sao chép mật khẩu.':'Could not copy the password.',
  'Nhập mật khẩu mới. Để trống để bỏ mật khẩu phòng.':'Enter a new password. Leave it blank to remove the room password.',
  'Chỉ trưởng phòng mới có thể đổi mật khẩu.':'Only the room owner can change the password.',
  'Bỏ mật khẩu sẽ cho phép mọi người vào phòng mà không cần nhập mật khẩu. Tiếp tục?':'Removing the password lets anyone join without entering one. Continue?',
  'Phòng đã thay đổi, hãy thử lại.':'The room has changed. Please try again.',
  'Đã đổi mật khẩu phòng.':'Room password changed.',
  'Đã bỏ mật khẩu phòng.':'Room password removed.',
  'Không thể lưu mật khẩu phòng.':'Could not save the room password.',
  'Vui lòng nhập tên playlist.':'Please enter a playlist name.',
  'Nhập tên playlist':'Enter a playlist name',
  'Chỉ trưởng phòng hoặc admin mới sửa playlist.':'Only the room owner or an admin can edit playlists.',
  'Chỉ trưởng phòng hoặc admin mới tạo playlist.':'Only the room owner or an admin can create playlists.',
  'Chỉ trưởng phòng hoặc admin mới bật shuffle.':'Only the room owner or an admin can enable shuffle.',
  'Hãy chọn một playlist.':'Select a playlist.',
  'Không thể lưu playlist.':'Could not save the playlist.',
  'Xoá playlist này?':'Delete this playlist?',
  'Chế độ hiển thị':'Visibility',
  'Riêng tư (chỉ chủ phòng)':'Private (room owner only)',
  'Công khai (mọi người)':'Public (everyone)',
  'Không thể tải playlist.':'Could not load playlists.',
  'Xoá phòng này? Tin nhắn và video sẽ bị xoá.':'Delete this room? Messages and videos will be deleted.',
  'Chưa nhận diện được liên kết video':'Could not recognize the video link.',
  'Không thể phát luồng này, đang chuyển video tiếp theo':'Could not play this stream. Skipping to the next video.',
  'Trình duyệt không hỗ trợ M3U8':'Your browser does not support M3U8.',
  'Không thể mở toàn màn hình.':'Could not enter fullscreen.',
  'Trình duyệt không hỗ trợ toàn màn hình.':'Your browser does not support fullscreen.',
  'Không gửi được tin nhắn.':'Could not send the message.',
  'Trình duyệt không hỗ trợ thông báo.':'Your browser does not support notifications.',
  'Hãy cho phép thông báo trong cài đặt trình duyệt.':'Allow notifications in your browser settings.',
  'Bạn chưa cho phép thông báo tin nhắn.':'You have not allowed message notifications.',
  'Đã bật thông báo tin nhắn.':'Message notifications enabled.',
  'Không thể bật thông báo tin nhắn.':'Could not enable message notifications.',
  'Hãy nhập tên hiển thị.':'Enter a display name.',
  'Hãy nhập ngày sinh theo định dạng DD/MM.':'Enter your birthday in DD/MM format.',
  'Ngày sinh không hợp lệ.':'Invalid birthday.',
  'Hãy chọn đủ ngày và tháng sinh.':'Please pick both day and month.',
  'Ngày':'Day',
  'Tháng':'Month',
  'Đã lưu thông tin tài khoản.':'Account details saved.',
  'Đã lưu thông tin nhưng không thể cập nhật tên trong phòng.':'Account details saved, but the room name could not be updated.',
  'Không thể lưu thông tin tài khoản.':'Could not save account details.',
  'Hãy nhập mật khẩu hiện tại.':'Enter your current password.',
  'Mật khẩu mới phải có ít nhất 6 ký tự.':'The new password must be at least 6 characters.',
  'Mật khẩu xác nhận không khớp.':'The password confirmation does not match.',
  'Mật khẩu hiện tại không đúng.':'The current password is incorrect.',
  'Cần đăng nhập lại để đổi mật khẩu.':'Sign in again before changing your password.',
  'Không thể đổi mật khẩu.':'Could not change the password.',
  'Đã đổi mật khẩu.':'Password changed.',
  'Không thể lưu ngôn ngữ.':'Could not save the language preference.',
  'Đã sao chép liên kết phòng':'Room link copied.',
  'Không kết nối được Firebase':'Could not connect to Firebase.',
  'Tên người xem':'Viewer',
  'Người xem':'Viewer',
  'Người xem (tên chưa lưu)':'Viewer (name unavailable)',
  'HLS':'HLS',
  'Video':'Video',
  'React':'React',
  'Trả lời tin nhắn':'Reply to message',
  'Chọn cảm xúc':'Choose a reaction',
  'VIP':'VIP',
  'Tim':'Heart',
  'Cười':'Laugh',
  'Ngạc nhiên':'Surprised',
  'Vỗ tay':'Clap',
  'Lửa':'Fire',
  'Tiệc':'Celebrate',
  'Thích':'Like',
  'Không thích':'Dislike',
  'Yêu thích':'Love',
  'Suy nghĩ':'Think',
  'Buồn':'Sad',
  'Tức giận':'Angry',
  'Bỏ VIP':'Remove VIP',
  'Cho VIP':'Grant VIP',
  'Thu hồi':'Revoke',
  'Cho phép':'Approve',
  'Kích hoạt':'Activate',
  'Tạm dừng':'Suspend',
  'Xoá tài khoản':'Delete account',
  'User':'User',
  'Moderator':'Moderator',
  'Admin':'Admin',
  'Quản lý kho sticker':'Sticker collection',
  'Sắp xếp kho sticker':'Sticker collection',
  'Tìm bộ sticker...':'Search sticker packs...',
  'Tìm bộ sticker':'Search sticker packs',
  'Thêm bộ sticker bạn thích':'Add the sticker packs you like',
  'Chọn ✏️ trong tab Sticker để thêm bộ sticker bạn thích':'Tap ✏️ in the Sticker tab to add sticker packs',
  'Không có bộ sticker nào khớp.':'No matching sticker packs.',
  'Recent':'Recent'
};
const vietnameseTranslations = Object.entries(englishTranslations).reduce((translations,[vietnamese,english]) => {
  if (!(english in translations)) translations[english] = vietnamese;
  return translations;
},{});
const newYearWishes = [
  ['Chúc bạn một năm mới rực rỡ!','Wishing you a bright new year!'],
  ['Mong mỗi ngày mới đều mang đến một niềm vui.','May every new day bring you a little joy.'],
  ['Chúc bạn bình an trong tim, nụ cười trên môi.','May your heart be peaceful and your smile be bright.'],
  ['Một năm mới, thật nhiều điều tốt đẹp đang chờ bạn.','A new year full of wonderful things awaits you.'],
  ['Chúc những điều bạn mong mỏi dần thành hiện thực.','May the things you hope for slowly come true.'],
  ['Mong bạn luôn có người thương để cùng sẻ chia.','May you always have someone to share life with.'],
  ['Chúc bạn đủ can đảm để bắt đầu điều mình yêu.','May you find the courage to begin what you love.'],
  ['Mong năm nay dịu dàng với bạn hơn năm cũ.','May this year be kinder to you than the last.'],
  ['Chúc bạn gặp nhiều may mắn trên mọi hành trình.','Wishing you good fortune on every journey.'],
  ['Mong những buổi sáng của bạn tràn đầy hy vọng.','May your mornings be filled with hope.'],
  ['Chúc bạn có thật nhiều khoảnh khắc đáng nhớ.','Wishing you countless moments to remember.'],
  ['Mong bạn luôn tìm thấy ánh sáng giữa những ngày mưa.','May you find light even on rainy days.'],
  ['Chúc bạn mạnh khỏe để tận hưởng mọi điều đẹp đẽ.','Wishing you health to enjoy all the beautiful things.'],
  ['Mong những nỗ lực thầm lặng của bạn sẽ nở hoa.','May your quiet efforts blossom beautifully.'],
  ['Chúc năm mới đầy ắp tiếng cười và những cái ôm.','May the new year bring laughter and warm hugs.'],
  ['Mong bạn được yêu thương theo cách bạn xứng đáng.','May you be loved in all the ways you deserve.'],
  ['Chúc những chuyến đi mới mang về kỷ niệm đẹp.','May new adventures bring home beautiful memories.'],
  ['Mong bạn luôn vững vàng và tin vào chính mình.','May you stay strong and believe in yourself.'],
  ['Chúc mọi điều giản đơn cũng trở nên thật đặc biệt.','May even the simplest moments feel special.'],
  ['Mong bạn tìm thấy niềm vui trong những điều nhỏ bé.','May you find joy in the little things.'],
  ['Chúc bạn một năm đủ đầy, không chỉ riêng vật chất.','Wishing you a year rich in more than possessions.'],
  ['Mong mọi dự định đều có một khởi đầu thuận lợi.','May every plan begin on a hopeful note.'],
  ['Chúc bạn được nghỉ ngơi mà không thấy có lỗi.','May you rest without feeling guilty.'],
  ['Mong mỗi cuộc gặp gỡ đều mang theo điều tốt lành.','May every encounter bring something good.'],
  ['Chúc bạn có thêm thời gian cho những người mình thương.','May you have more time for the people you love.'],
  ['Mong bạn luôn giữ được sự tò mò và nhiệt huyết.','May you keep your curiosity and enthusiasm alive.'],
  ['Chúc những ước mơ bé nhỏ cũng được nâng niu.','May your smallest dreams be treasured too.'],
  ['Mong năm mới đem đến những bất ngờ thật dễ thương.','May the new year surprise you in lovely ways.'],
  ['Chúc bạn bước qua thử thách với trái tim kiên cường.','May you meet challenges with a resilient heart.'],
  ['Mong bạn được là chính mình, tự do và hạnh phúc.','May you be free and happy being yourself.'],
  ['Chúc những ngày bận rộn vẫn có phút giây bình yên.','May even busy days hold moments of peace.'],
  ['Mong bạn nhận được thật nhiều tin vui bất ngờ.','May delightful news find its way to you.'],
  ['Chúc bạn gặp đúng người, đúng lúc, đúng nơi.','May you meet the right people at the right time.'],
  ['Mong những điều chưa trọn vẹn sẽ tìm được câu trả lời.','May unfinished chapters find their answers.'],
  ['Chúc bạn cười thật nhiều, lo âu thật ít.','Wishing you more laughter and fewer worries.'],
  ['Mong mỗi bước tiến, dù nhỏ, đều khiến bạn tự hào.','May every step forward make you proud.'],
  ['Chúc bạn một năm mới ngập tràn cảm hứng.','Wishing you a year overflowing with inspiration.'],
  ['Mong hạnh phúc ghé thăm bạn theo những cách bất ngờ.','May happiness find you in unexpected ways.'],
  ['Chúc bạn giữ được những điều quý giá nhất bên mình.','May you keep what matters most close to you.'],
  ['Mong bạn luôn có lý do để háo hức với ngày mai.','May you always have a reason to look forward to tomorrow.'],
  ['Chúc những ngày đoàn viên thêm ấm áp, yêu thương.','May your gatherings be warm and full of love.'],
  ['Mong bạn biết mình đã làm tốt đến nhường nào.','May you recognize how well you have done.'],
  ['Chúc bạn gặp nhiều cơ hội và đủ tự tin nắm lấy.','May you find opportunities and the confidence to take them.'],
  ['Mong mọi muộn phiền cũ khép lại thật nhẹ nhàng.','May old worries gently come to rest.'],
  ['Chúc bạn được sống chậm và tận hưởng từng phút giây.','May you slow down and savor each moment.'],
  ['Mong những người thân yêu luôn bình an bên bạn.','May your loved ones stay safe and close.'],
  ['Chúc bạn thêm dũng khí theo đuổi điều còn dang dở.','May you have courage to pursue unfinished dreams.'],
  ['Mong năm mới mang đến nhiều ngày đáng yêu hơn.','May the new year bring more lovely days.'],
  ['Chúc tình bạn và tình yêu luôn được vun đắp.','May friendship and love continue to grow.'],
  ['Mong năm nay là một chương thật đẹp của bạn.','May this year be a beautiful chapter in your story.']
];
let newYearWishIndex = 0;
function renderNewYearWish() {
  const wish = newYearWishes[newYearWishIndex][currentLanguage === 'en' ? 1 : 0];
  document.querySelectorAll('.new-year-celebration-subtitle,.tet-celebration-subtitle').forEach(element => {
    element.textContent = wish;
  });
}
const languageExcludedText = '.message-text,.message-name,.message-quote,.message-quote-name,.online-name,.room-name,.room-item b,.admin-user b,.admin-user span,.playlist-select option,#media-playlist option,.playlist-title,.playlist-url,.history-title,.fullscreen-message-name,.fullscreen-message-text,.reply-preview-name,.reply-preview-text,.avatar';

function translatePhrase(value) {
  if (currentLanguage === 'en') return englishTranslations[value] || value;
  return vietnameseTranslations[value] || value;
}

function translateTextNode(node) {
  if (!node.nodeValue.trim() || node.parentElement?.closest(languageExcludedText)) return;
  const raw = node.nodeValue;
  const phrase = raw.trim();
  const translated = translatePhrase(phrase);
  if (translated === phrase) return;
  const start = raw.indexOf(phrase);
  node.nodeValue = `${raw.slice(0,start)}${translated}${raw.slice(start + phrase.length)}`;
}

function translateElementAttributes(element) {
  if (element.matches(languageExcludedText)) return;
  const attributes = ['title','placeholder','aria-label'];
  if (element.matches('optgroup')) attributes.push('label');
  attributes.forEach(attribute => {
    const value = element.getAttribute(attribute);
    if (value === null) return;
    const translated = translatePhrase(value);
    if (translated !== value) element.setAttribute(attribute,translated);
  });
}

function translateSubtree(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE && root !== document) return;
  if (root.nodeType === Node.ELEMENT_NODE) translateElementAttributes(root);
  const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) translateTextNode(node);
  if (root.nodeType === Node.ELEMENT_NODE) {
    root.querySelectorAll('[title],[placeholder],[aria-label],optgroup[label]').forEach(translateElementAttributes);
  }
}

function applyLanguage(language) {
  currentLanguage = language === 'en' ? 'en' : 'vi';
  document.documentElement.lang = currentLanguage;
  document.title = currentLanguage === 'en' ? 'HuHi — Watch together' : 'HuHi — Hú hí xem cùng nhau';
  languageSelects.forEach(select => { select.value = currentLanguage; });
  localStorage.setItem('rap-dem-language',currentLanguage);
  updateChatNotificationButton();
  buildBirthdaySelects();
  translateSubtree(document.body);
  renderTypingIndicators();
  renderNewYearWish();
}

const languageObserver = new MutationObserver(mutations => {
  mutations.forEach(mutation => {
    if (mutation.type === 'characterData') {
      translateTextNode(mutation.target);
    } else if (mutation.type === 'attributes') {
      translateElementAttributes(mutation.target);
    } else {
      mutation.addedNodes.forEach(translateSubtree);
    }
  });
});
languageObserver.observe(document.body,{
  subtree:true,
  childList:true,
  characterData:true,
  attributes:true,
  attributeFilter:['title','placeholder','aria-label','label']
});
applyLanguage(currentLanguage);

let languageSaveRequest = 0;
async function saveLanguagePreference(language) {
  if (language !== 'vi' && language !== 'en') return;
  const previousLanguage = currentLanguage;
  const request = ++languageSaveRequest;
  applyLanguage(language);
  if (!currentUser) return;
  try {
    await set(ref(database,`users/${currentUser.uid}/language`),language);
    if (request === languageSaveRequest) currentProfile = { ...currentProfile,language };
  } catch (error) {
    console.error(error);
    if (request === languageSaveRequest) {
      applyLanguage(currentProfile?.language === 'en' ? 'en' : previousLanguage);
      toast('Không thể lưu ngôn ngữ.');
    }
  }
}

languageSelects.forEach(select => {
  select.addEventListener('change',() => saveLanguagePreference(select.value));
});

function updateSidebarWidth(width,persist = false) {
  const maxWidth = window.innerWidth <= 820 ? 640 : Math.max(minSidebarWidth,Math.min(640,window.innerWidth - 428));
  sidebarWidth = Math.max(minSidebarWidth,Math.min(maxWidth,width));
  document.documentElement.style.setProperty('--sidebar-width',`${sidebarWidth}px`);
  layoutApp.style.setProperty('--sidebar-width',`${sidebarWidth}px`);
  layoutSplitter.setAttribute('aria-valuenow',String(Math.round(sidebarWidth)));
  layoutSplitter.setAttribute('aria-valuemax',String(Math.round(maxWidth)));
  layoutSplitter.setAttribute('aria-valuetext',`Khung chat rộng ${Math.round(sidebarWidth)} pixel`);
  if (persist && currentRoomCode) {
    localStorage.setItem(`${sidebarWidthStoragePrefix}${currentRoomCode}`,String(sidebarWidth));
  }
}

function getStoredSidebarWidth(roomCode) {
  const savedWidth = localStorage.getItem(`${sidebarWidthStoragePrefix}${roomCode}`)
    ?? localStorage.getItem(legacySidebarWidthStorageKey);
  const parsedWidth = Number(savedWidth);
  return Number.isFinite(parsedWidth) && parsedWidth > 0 ? parsedWidth : 330;
}

function finishSidebarResize() {
  if (resizePointerId === null) return;
  resizePointerId = null;
  layoutSplitter.classList.remove('dragging');
  document.body.classList.remove('layout-resizing');
  updateSidebarWidth(sidebarWidth,true);
}

layoutSplitter.addEventListener('pointerdown',event => {
  if (event.button !== 0) return;
  event.preventDefault();
  resizePointerId = event.pointerId;
  layoutSplitter.setPointerCapture(event.pointerId);
  layoutSplitter.classList.add('dragging');
  document.body.classList.add('layout-resizing');
});
layoutSplitter.addEventListener('pointermove',event => {
  if (resizePointerId === event.pointerId) {
    updateSidebarWidth(window.innerWidth - event.clientX - layoutSplitter.offsetWidth / 2);
  }
});
layoutSplitter.addEventListener('pointerup',finishSidebarResize);
layoutSplitter.addEventListener('pointercancel',finishSidebarResize);
layoutSplitter.addEventListener('keydown',event => {
  if (event.key === 'ArrowLeft') updateSidebarWidth(sidebarWidth + 16,true);
  else if (event.key === 'ArrowRight') updateSidebarWidth(sidebarWidth - 16,true);
  else if (event.key === 'Home') updateSidebarWidth(minSidebarWidth,true);
  else if (event.key === 'End') updateSidebarWidth(640,true);
  else return;
  event.preventDefault();
});
window.addEventListener('resize',() => updateSidebarWidth(sidebarWidth));
updateSidebarWidth(sidebarWidth);

function applyTheme(theme,save = true) {
  const selectedTheme = themeColors[theme] ? theme : 'dark';
  document.documentElement.dataset.theme = selectedTheme;
  document.querySelector('meta[name="theme-color"]').content = themeColors[selectedTheme];
  themeSelects.forEach(select => { select.value = selectedTheme; });
  if (save) localStorage.setItem('rap-dem-theme',selectedTheme);
}

themeSelects.forEach(select => {
  select.addEventListener('change',() => applyTheme(select.value));
});
applyTheme(localStorage.getItem('rap-dem-theme') || 'dark',false);

function applyChatFont(font,save = true) {
  const selectedFont = chatFontFamilies[font] ? font : 'default';
  document.documentElement.style.setProperty('--chat-font-family',chatFontFamilies[selectedFont]);
  chatFontSelect.value = selectedFont;
  if (save) localStorage.setItem('rap-dem-chat-font',selectedFont);
}

chatFontSelect.addEventListener('change',() => applyChatFont(chatFontSelect.value));
applyChatFont(localStorage.getItem('rap-dem-chat-font') || 'default',false);

function applyChatSize(size,save = true) {
  const selectedSize = ['13','15','17','19'].includes(size) ? size : '13';
  document.documentElement.style.setProperty('--chat-font-size',`${selectedSize}px`);
  chatSizeSelect.value = selectedSize;
  if (save) localStorage.setItem('rap-dem-chat-size',selectedSize);
}

chatSizeSelect.addEventListener('change',() => applyChatSize(chatSizeSelect.value));
applyChatSize(localStorage.getItem('rap-dem-chat-size') || '13',false);

function applyFullscreenChatSize(size,save = true) {
  const selectedSize = ['13','15','17','19'].includes(size) ? size : '13';
  document.documentElement.style.setProperty('--fullscreen-chat-font-size',`${selectedSize}px`);
  fullscreenChatSizeSelect.value = selectedSize;
  if (save) localStorage.setItem('rap-dem-fullscreen-chat-size',selectedSize);
}

fullscreenChatSizeSelect.addEventListener('change',() => applyFullscreenChatSize(fullscreenChatSizeSelect.value));
applyFullscreenChatSize(
  localStorage.getItem('rap-dem-fullscreen-chat-size') || localStorage.getItem('rap-dem-chat-size') || '13',
  false
);

const settingsModal = document.getElementById('settings-modal');
const hlsRecoveryPreferenceKey = 'rap-dem-hls-transition-recovery';
const hlsRecoverySetting = document.getElementById('settings-hls-recovery');
hlsRecoverySetting.checked = true;
hlsRecoverySetting.onchange = () => saveHlsRecoveryPreference(hlsRecoverySetting.checked);
let hlsRecoveryPreferenceRequest = 0;

async function loadHlsRecoveryPreference(user) {
  const request = ++hlsRecoveryPreferenceRequest;
  if (!user) {
    hlsRecoverySetting.checked = true;
    return;
  }
  try {
    const snapshot = await get(ref(database,`users/${user.uid}/settings/hlsTransitionRecovery`));
    const enabled = typeof snapshot.val() === 'boolean' ? snapshot.val() : true;
    if (request !== hlsRecoveryPreferenceRequest) return;
    hlsRecoverySetting.checked = enabled;
    localStorage.setItem(hlsRecoveryPreferenceKey,String(enabled));
    if (!snapshot.exists()) await set(ref(database,`users/${user.uid}/settings/hlsTransitionRecovery`),true);
  } catch (error) {
    console.error('Không thể tải tùy chọn khôi phục HLS.',error);
    hlsRecoverySetting.checked = localStorage.getItem(hlsRecoveryPreferenceKey) !== 'false';
  }
}

async function saveHlsRecoveryPreference(enabled) {
  hlsRecoverySetting.checked = enabled;
  localStorage.setItem(hlsRecoveryPreferenceKey,String(enabled));
  if (!currentUser) return;
  try {
    await set(ref(database,`users/${currentUser.uid}/settings/hlsTransitionRecovery`),enabled);
  } catch (error) {
    console.error('Không thể lưu tùy chọn khôi phục HLS.',error);
    toast('Không lưu được tùy chọn khôi phục video.');
  }
}
function openSettingsModal() {
  settingsModal.classList.add('open');
  chatSizeSelect.focus();
}

function closeSettingsModal() {
  settingsModal.classList.remove('open');
}

document.getElementById('settings-button-lobby').onclick = openSettingsModal;
document.getElementById('settings-button-room').onclick = openSettingsModal;
document.getElementById('settings-close').onclick = closeSettingsModal;
document.getElementById('settings-done').onclick = closeSettingsModal;
settingsModal.onclick = event => {
  if (event.target === settingsModal) closeSettingsModal();
};

const annualSeasonalEvents = [
  { id:'christmas',month:12,day:25,leadDays:30 },
  { id:'halloween',month:10,day:31,leadDays:10 },
  { id:'valentine',month:2,day:14,leadDays:10 },
  { id:'womens-day',month:3,day:8,leadDays:10 },
  { id:'vietnamese-womens-day',month:10,day:20,leadDays:10 },
  { id:'reunification-day',month:4,day:30,leadDays:10 },
  { id:'martyrs-day',month:7,day:27,leadDays:10 },
  { id:'national-day',month:9,day:2,leadDays:10 }
];
const selectableSeasonalEvents = new Set([...annualSeasonalEvents.map(event => event.id),'tet','tet-celebration','tet-burst','birthday','new-year','new-year-celebration']);
const seasonalPreviewStorageKey = 'rap-dem-event-preview';

function getSeasonalPreviewMode() {
  const mode = localStorage.getItem(seasonalPreviewStorageKey) || 'auto';
  return mode === 'off' || selectableSeasonalEvents.has(mode) ? mode : 'auto';
}

function getDaysUntil(date,today) {
  return Math.round((date.getTime() - today.getTime()) / 86400000);
}

function nextAnnualDate(month,day,today) {
  let date = new Date(today.getFullYear(),month - 1,day);
  if (date < today) date = new Date(today.getFullYear() + 1,month - 1,day);
  return date;
}

// Vietnamese lunar calendar (UTC+7) — algorithm by Hồ Ngọc Đức
function lunarINT(d) { return Math.floor(d); }
function lunarJdFromDate(dd,mm,yy) {
  const a = lunarINT((14-mm)/12);
  const y = yy+4800-a;
  const m = mm+12*a-3;
  let jd = dd+lunarINT((153*m+2)/5)+365*y+lunarINT(y/4)-lunarINT(y/100)+lunarINT(y/400)-32045;
  if (jd < 2299161) jd = dd+lunarINT((153*m+2)/5)+365*y+lunarINT(y/4)-32083;
  return jd;
}
function lunarNewMoon(k) {
  const T = k/1236.85;
  const T2 = T*T;
  const T3 = T2*T;
  const dr = Math.PI/180;
  let Jd1 = 2415020.75933+29.53058868*k+0.0001178*T2-0.000000155*T3;
  Jd1 = Jd1+0.00033*Math.sin((166.56+132.87*T-0.009173*T2)*dr);
  const M = 359.2242+29.10535608*k-0.0000333*T2-0.00000347*T3;
  const Mpr = 306.0253+385.81691806*k+0.0107306*T2+0.00001236*T3;
  const F = 21.2964+390.67050646*k-0.0016528*T2-0.00000239*T3;
  let C1 = (0.1734-0.000393*T)*Math.sin(M*dr)+0.0021*Math.sin(2*dr*M);
  C1 = C1-0.4068*Math.sin(Mpr*dr)+0.0161*Math.sin(dr*2*Mpr);
  C1 = C1-0.0004*Math.sin(dr*3*Mpr);
  C1 = C1+0.0104*Math.sin(dr*2*F)-0.0051*Math.sin(dr*(M+Mpr));
  C1 = C1-0.0074*Math.sin(dr*(M-Mpr))+0.0004*Math.sin(dr*(2*F+M));
  C1 = C1-0.0004*Math.sin(dr*(2*F-M))-0.0006*Math.sin(dr*(2*F+Mpr));
  C1 = C1+0.001*Math.sin(dr*(2*F-Mpr))+0.0005*Math.sin(dr*(2*Mpr+M));
  let deltat;
  if (T < -11) deltat = 0.001+0.000839*T+0.0002261*T2-0.00000845*T3-0.000000081*T*T3;
  else deltat = -0.000278+0.000265*T+0.000262*T2;
  return Jd1+C1-deltat;
}
function lunarSunLongitude(jdn) {
  const T = (jdn-2451545.0)/36525;
  const T2 = T*T;
  const dr = Math.PI/180;
  const M = 357.52910+35999.05030*T-0.0001559*T2-0.00000048*T*T2;
  const L0 = 280.46645+36000.76983*T+0.0003032*T2;
  let DL = (1.914600-0.004817*T-0.000014*T2)*Math.sin(dr*M);
  DL = DL+(0.019993-0.000101*T)*Math.sin(dr*2*M)+0.000290*Math.sin(dr*3*M);
  let L = L0+DL;
  L = L*dr;
  return L-Math.PI*2*(lunarINT(L/(Math.PI*2)));
}
function lunarGetSunLongitude(dayNumber,timeZone) { return lunarINT(lunarSunLongitude(dayNumber-0.5-timeZone/24)/Math.PI*6); }
function lunarGetNewMoonDay(k,timeZone) { return lunarINT(lunarNewMoon(k)+0.5+timeZone/24); }
function lunarGetMonth11(yy,timeZone) {
  const off = lunarJdFromDate(31,12,yy)-2415021;
  const k = lunarINT(off/29.530588853);
  let nm = lunarGetNewMoonDay(k,timeZone);
  const sunLong = lunarGetSunLongitude(nm,timeZone);
  if (sunLong >= 9) nm = lunarGetNewMoonDay(k-1,timeZone);
  return nm;
}
function lunarGetLeapMonthOffset(a11,timeZone) {
  const k = lunarINT((a11-2415021.076998695)/29.530588853+0.5);
  let last = 0;
  let i = 1;
  let arc = lunarGetSunLongitude(lunarGetNewMoonDay(k+i,timeZone),timeZone);
  do {
    last = arc;
    i++;
    arc = lunarGetSunLongitude(lunarGetNewMoonDay(k+i,timeZone),timeZone);
  } while (arc !== last && i < 14);
  return i-1;
}
function convertSolar2Lunar(dd,mm,yy,timeZone = 7) {
  const dayNumber = lunarJdFromDate(dd,mm,yy);
  const k = lunarINT((dayNumber-2415021.076998695)/29.530588853);
  let monthStart = lunarGetNewMoonDay(k+1,timeZone);
  if (monthStart > dayNumber) monthStart = lunarGetNewMoonDay(k,timeZone);
  let a11 = lunarGetMonth11(yy,timeZone);
  let b11 = a11;
  let lunarYear;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = lunarGetMonth11(yy-1,timeZone);
  } else {
    lunarYear = yy+1;
    b11 = lunarGetMonth11(yy+1,timeZone);
  }
  const lunarDay = dayNumber-monthStart+1;
  const diff = lunarINT((monthStart-a11)/29);
  let lunarLeap = 0;
  let lunarMonth = diff+11;
  if (b11-a11 > 365) {
    const leapMonthDiff = lunarGetLeapMonthOffset(a11,timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff+10;
      if (diff === leapMonthDiff) lunarLeap = 1;
    }
  }
  if (lunarMonth > 12) lunarMonth = lunarMonth-12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
  return [lunarDay,lunarMonth,lunarYear];
}

function getLunarNewYearDate(year) {
  try {
    // scan Jan-Mar for lunar 1/1 (mùng 1 Tết)
    for (let month = 1;month <= 3;month++) {
      const lastDay = [31,29,31][month-1];
      for (let day = 1;day <= lastDay;day++) {
        const [lunarDay,lunarMonth] = convertSolar2Lunar(day,month,year);
        if (lunarDay === 1 && lunarMonth === 1) return new Date(year,month-1,day);
      }
    }
    console.error(`Không tìm thấy ngày Tết âm lịch cho năm ${year}.`);
  } catch (error) {
    console.error('Không thể tính ngày Tết âm lịch.',error);
  }
  return null;
}

function normalizeBirthday(value) {
  if (typeof value !== 'string') return null;
  const dayMonth = /^(\d{2})-(\d{2})$/.exec(value);
  if (dayMonth) return `${dayMonth[1]}-${dayMonth[2]}`;
  const fullDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (fullDate) return `${fullDate[3]}-${fullDate[2]}`;
  return null;
}

function updateSeasonalBackground() {
  if (currentProfile?.role === 'admin') {
    const previewMode = getSeasonalPreviewMode();
    if (previewMode === 'off') {
      delete document.documentElement.dataset.event;
      return;
    }
    if (selectableSeasonalEvents.has(previewMode)) {
      document.documentElement.dataset.event = previewMode;
      return;
    }
  }

  const now = new Date();
  if (now.getMonth() === 0 && now.getDate() === 1 && now.getHours() < 6) {
    document.documentElement.dataset.event = 'new-year-celebration';
    return;
  }
  if (now.getMonth() === 11 && now.getDate() >= 26) {
    document.documentElement.dataset.event = 'new-year';
    return;
  }
  const today = new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const candidates = [];
  annualSeasonalEvents.forEach(event => {
    const date = nextAnnualDate(event.month,event.day,today);
    const daysUntil = getDaysUntil(date,today);
    if (daysUntil <= event.leadDays) candidates.push({ id:event.id,daysUntil });
  });

  // mùng 1-5 Tết: 0h-6h mùng 1 → tet-burst (pháo hoa), 6h mùng 1 → hết mùng 5 → tet-celebration
  const thisYearLunarNewYear = getLunarNewYearDate(today.getFullYear());
  if (thisYearLunarNewYear) {
    const daysSince = -getDaysUntil(thisYearLunarNewYear,today); // 0 = mùng 1, 4 = mùng 5
    if (daysSince >= 0 && daysSince <= 4) {
      document.documentElement.dataset.event = (daysSince === 0 && now.getHours() < 6) ? 'tet-burst' : 'tet-celebration';
      return;
    }
  }
  let lunarNewYear = thisYearLunarNewYear;
  if (lunarNewYear && lunarNewYear < today) lunarNewYear = getLunarNewYearDate(today.getFullYear() + 1);
  // the 15 days before lunar new year → tet countdown (outranks other seasonal
  // events it may overlap with — only birthday still wins over it)
  if (lunarNewYear) {
    const daysUntil = getDaysUntil(lunarNewYear,today);
    if (daysUntil <= 15) candidates.push({ id:'tet',daysUntil,priority:2 });
  }

  const normalizedBirthday = normalizeBirthday(currentProfile?.birthday);
  const birthday = normalizedBirthday ? /^(\d{2})-(\d{2})$/.exec(normalizedBirthday) : null;
  if (birthday) {
    const day = Number(birthday[1]);
    const month = Number(birthday[2]);
    const validationDate = new Date(2000,month - 1,day);
    if (validationDate.getMonth() === month - 1 && validationDate.getDate() === day) {
      const date = nextAnnualDate(month,day,today);
      const daysUntil = getDaysUntil(date,today);
      if (daysUntil <= 10) candidates.push({ id:'birthday',daysUntil,priority:3 });
    }
  }

  candidates.sort((left,right) => (right.priority || 0) - (left.priority || 0) || left.daysUntil - right.daysUntil);
  if (candidates.length) document.documentElement.dataset.event = candidates[0].id;
  else delete document.documentElement.dataset.event;
}

function updateNewYearCountdown() {
  const now = new Date();
  const target = new Date(now.getFullYear() + 1,0,1);
  const remaining = Math.max(0,Math.ceil((target.getTime() - now.getTime()) / 1000));
  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining % 86400 / 3600),
    Math.floor(remaining % 3600 / 60),
    remaining % 60
  ];
  document.querySelectorAll('.new-year-countdown').forEach(countdown => {
    countdown.querySelector('.new-year-year').textContent = target.getFullYear();
    countdown.querySelectorAll('.new-year-number').forEach((number,index) => {
      number.textContent = String(values[index]).padStart(2,'0');
    });
  });
  const celebrationYear = now.getMonth() === 0 && now.getDate() === 1 ? now.getFullYear() : target.getFullYear();
  document.querySelectorAll('.new-year-celebration-year').forEach(year => {
    year.textContent = celebrationYear;
  });
}

// lunar new year celebration banner: show the lunar year being welcomed
let tetCelebrationYear = null;
function updateTetCelebrationYear() {
  if (document.documentElement.dataset.event !== 'tet-celebration' && document.documentElement.dataset.event !== 'tet-burst') return;
  if (tetCelebrationYear === null) {
    const today = new Date();
    let lunarNewYear = getLunarNewYearDate(today.getFullYear());
    if (lunarNewYear && lunarNewYear < today) lunarNewYear = getLunarNewYearDate(today.getFullYear() + 1);
    if (!lunarNewYear) return;
    tetCelebrationYear = lunarNewYear.getFullYear();
  }
  document.querySelectorAll('.tet-celebration-year').forEach(year => {
    year.textContent = tetCelebrationYear;
  });
}
updateTetCelebrationYear();

// Tết countdown — counts down to lunar new year's eve (midnight before the
// lunar new year date), shown while the tet event background is active
let tetCountdownTarget = null;
function updateTetCountdown() {
  if (document.documentElement.dataset.event !== 'tet') return;
  if (!tetCountdownTarget) {
    const today = new Date();
    let lunarNewYear = getLunarNewYearDate(today.getFullYear());
    if (lunarNewYear && lunarNewYear < today) lunarNewYear = getLunarNewYearDate(today.getFullYear() + 1);
    if (!lunarNewYear) return;
    tetCountdownTarget = new Date(lunarNewYear.getFullYear(),lunarNewYear.getMonth(),lunarNewYear.getDate());
  }
  const remaining = Math.max(0,Math.ceil((tetCountdownTarget.getTime() - Date.now()) / 1000));
  const values = [
    Math.floor(remaining / 86400),
    Math.floor(remaining % 86400 / 3600),
    Math.floor(remaining % 3600 / 60),
    remaining % 60
  ];
  document.querySelectorAll('.tet-countdown').forEach(countdown => {
    countdown.querySelector('.tet-year').textContent = tetCountdownTarget.getFullYear();
    countdown.querySelectorAll('.new-year-number').forEach((number,index) => {
      number.textContent = String(values[index]).padStart(2,'0');
    });
  });
}

updateNewYearCountdown();
setInterval(updateNewYearCountdown,1000);
updateTetCountdown();
setInterval(updateTetCountdown,1000);
setInterval(updateTetCelebrationYear,1000);
setInterval(() => {
  const event = document.documentElement.dataset.event;
  if (event !== 'new-year-celebration' && event !== 'tet-celebration' && event !== 'tet-burst') return;
  const subtitles = document.querySelectorAll('.new-year-celebration-subtitle,.tet-celebration-subtitle');
  subtitles.forEach(element => element.classList.add('changing'));
  setTimeout(() => {
    newYearWishIndex = (newYearWishIndex + 1) % newYearWishes.length;
    renderNewYearWish();
    subtitles.forEach(element => element.classList.remove('changing'));
  },350);
},8000);

function scheduleSeasonalBackgroundRefresh() {
  clearTimeout(seasonalRefreshTimer);
  const now = new Date();
  const nextDay = now.getMonth() === 0 && now.getDate() === 1 && now.getHours() < 6
    ? new Date(now.getFullYear(),0,1,6,0,0,100)
    : new Date(now.getFullYear(),now.getMonth(),now.getDate() + 1,0,0,0,100);
  seasonalRefreshTimer = setTimeout(() => {
    updateSeasonalBackground();
    scheduleSeasonalBackgroundRefresh();
  },nextDay.getTime() - now.getTime());
}

scheduleSeasonalBackgroundRefresh();
document.addEventListener('visibilitychange',() => {
  if (!document.hidden) {
    updateSeasonalBackground();
    scheduleSeasonalBackgroundRefresh();
  }
});

let santaGiftTimer = null;

function spawnSantaGift() {
  if (document.documentElement.dataset.event !== 'christmas' || document.hidden) return;
  const santa = document.querySelector('.flyby-santa');
  if (!santa) return;
  const bounds = santa.getBoundingClientRect();
  if (!bounds.width || bounds.right < 0 || bounds.left > window.innerWidth) return;

  const gift = document.createElement('div');
  gift.className = 'santa-gift-drop';
  gift.style.left = `${bounds.left + bounds.width * .58}px`;
  gift.style.top = `${bounds.top + bounds.height * .48}px`;
  gift.style.setProperty('--gift-drift',`${-18 + Math.random() * 36}px`);
  document.querySelector('.seasonal-decorations')?.appendChild(gift);
  gift.addEventListener('animationend',() => gift.remove(),{once:true});
  setTimeout(() => gift.remove(),3200);
}

if (!santaGiftTimer) santaGiftTimer = setInterval(spawnSantaGift,3500);

function updateChatNotificationButton() {
  const supported = 'Notification' in window;
  const permissionDenied = supported && Notification.permission === 'denied';
  const active = chatNotificationsEnabled && supported && Notification.permission === 'granted';
  chatNotificationButton.disabled = !supported || permissionDenied;
  chatNotificationButton.textContent = currentLanguage === 'en'
    ? permissionDenied ? '🔕 Blocked' : active ? '🔔 Enabled' : '🔔 Notifications'
    : permissionDenied ? '🔕 Bị chặn' : active ? '🔔 Đang bật' : '🔔 Thông báo';
  chatNotificationButton.title = permissionDenied
    ? 'Hãy cho phép thông báo trong cài đặt trình duyệt.'
    : active ? 'Tắt thông báo tin nhắn' : 'Bật thông báo tin nhắn';
  chatNotificationButton.setAttribute('aria-label',chatNotificationButton.title);
  chatNotificationButton.setAttribute('aria-pressed',String(active));
}

chatNotificationButton.onclick = async () => {
  if (!('Notification' in window)) return toast('Trình duyệt không hỗ trợ thông báo.');
  if (chatNotificationsEnabled && Notification.permission === 'granted') {
    chatNotificationsEnabled = false;
    localStorage.setItem('rap-dem-chat-notifications','false');
    updateChatNotificationButton();
    return;
  }
  if (Notification.permission === 'denied') return toast('Hãy cho phép thông báo trong cài đặt trình duyệt.');
  try {
    const permission = Notification.permission === 'granted'
      ? 'granted'
      : await Notification.requestPermission();
    if (permission !== 'granted') {
      updateChatNotificationButton();
      return toast('Bạn chưa cho phép thông báo tin nhắn.');
    }
    chatNotificationsEnabled = true;
    localStorage.setItem('rap-dem-chat-notifications','true');
    updateChatNotificationButton();
    toast('Đã bật thông báo tin nhắn.');
  } catch (error) {
    console.error(error);
    toast('Không thể bật thông báo tin nhắn.');
  }
};

updateChatNotificationButton();

function showView(view) {
  authView.hidden = view !== 'auth';
  pendingView.hidden = view !== 'pending';
  suspendedView.hidden = view !== 'suspended';
  lobbyView.hidden = view !== 'lobby';
  roomView.hidden = view !== 'room';
}

function showAuth(error = '') {
  if (roomHistoryUnsubscribe) {
    roomHistoryUnsubscribe();
    roomHistoryUnsubscribe = null;
  }
  if (adminUsersUnsubscribe) {
    adminUsersUnsubscribe();
    adminUsersUnsubscribe = null;
  }
  showView('auth');
  authError.textContent = error;
}

function showPending() {
  showView('pending');
}

function showSuspended() {
  showView('suspended');
}

function showLobby() {
  showView('lobby');
  if (!roomHistoryUnsubscribe) {
    roomHistoryUnsubscribe = onValue(
      ref(database, `users/${currentUser.uid}/roomHistory`),
      renderRooms,
      error => {
        console.error(error);
        roomList.innerHTML = '<div class="empty-list">Không thể tải phòng đã truy cập.</div>';
      }
    );
  }
  if (!autoJoinAttempted) {
    autoJoinAttempted = true;
    const code = new URLSearchParams(location.search).get('room');
    if (code) openJoinRoom(code.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8));
  }
}

function showRoom() {
  showView('room');
}

function setAuthError(message) {
  authError.textContent = message;
  authError.classList.remove('success');
}

function setAuthSuccess(message) {
  authError.textContent = message;
  authError.classList.add('success');
}

function setAuthMode(mode) {
  document.getElementById('login-form').hidden = mode !== 'login';
  document.getElementById('signup-form').hidden = mode !== 'signup';
  document.querySelectorAll('[data-auth-mode]').forEach(button => {
    const active = button.dataset.authMode === mode;
    button.classList.toggle('active',active);
    button.setAttribute('aria-selected',String(active));
  });
  setAuthError('');
}

document.querySelectorAll('[data-auth-mode]').forEach(button => {
  button.addEventListener('click',() => setAuthMode(button.dataset.authMode));
});

document.getElementById('forgot-password-button').onclick = async () => {
  const emailInput = document.getElementById('login-email');
  const email = emailInput.value.trim();
  if (!email || !emailInput.validity.valid) {
    setAuthError('Vui lòng nhập email hợp lệ để đặt lại mật khẩu.');
    emailInput.focus();
    return;
  }
  try {
    await sendPasswordResetEmail(auth,email);
    setAuthSuccess('Nếu email này đã đăng ký, hướng dẫn đặt lại mật khẩu sẽ được gửi đến hộp thư.');
  } catch (error) {
    console.error(error);
    const message = error.code === 'auth/invalid-email'
      ? 'Email không hợp lệ.'
      : 'Không thể gửi email đặt lại mật khẩu. Vui lòng thử lại.';
    setAuthError(message);
  }
};

document.getElementById('login-form').onsubmit = async event => {
  event.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  try {
    accountDeleted = false;
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    setAuthError(authMessage(error));
  }
};

document.getElementById('signup-form').onsubmit = async event => {
  event.preventDefault();
  const displayName = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  if (!displayName) return setAuthError('Vui lòng nhập tên hiển thị.');
  try {
    accountDeleted = false;
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await set(ref(database, `users/${credential.user.uid}/email`), email);
    await set(ref(database, `users/${credential.user.uid}/displayName`), displayName);
    await set(ref(database, `users/${credential.user.uid}/role`), 'user');
    await set(ref(database, `users/${credential.user.uid}/approved`), false);
    await set(ref(database, `users/${credential.user.uid}/vip`), false);
    await set(ref(database, `users/${credential.user.uid}/accountStatus`), 'active');
    await set(ref(database, `users/${credential.user.uid}/createdAt`), serverTimestamp());
  } catch (error) {
    console.error(error);
    setAuthError(authMessage(error));
  }
};

function authMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'Email này đã được đăng ký.',
    'auth/invalid-email': 'Email không hợp lệ.',
    'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.',
    'auth/weak-password': 'Mật khẩu phải có ít nhất 6 ký tự.',
    'auth/operation-not-allowed': 'Chưa bật Email/Password trong Firebase Auth.',
    'auth/configuration-not-found': 'Chưa bật Email/Password trong Firebase Auth.'
  };
  return messages[error.code] || `Không thể đăng nhập (${error.code || 'unknown'}).`;
}

onAuthStateChanged(auth, user => {
  if (profileUnsubscribe) profileUnsubscribe();
  if (giphyConfigUnsubscribe) giphyConfigUnsubscribe();
  currentUser = user;
  loadHlsRecoveryPreference(user);
  // admin voice-debug switch (global node, read-only for non-admins)
  if (user) {
    giphyConfigUnsubscribe = onValue(ref(database,'config/giphyApiKey'),snapshot => {
      giphyApiKey = typeof snapshot.val() === 'string' ? snapshot.val().trim() : '';
      if (chatGifPanel && !chatGifPanel.hidden && giphyApiKey) loadGiphy(chatGifSearch.value.trim());
    },error => {
      console.error('Không thể tải cấu hình Giphy.',error);
    });
    onValue(ref(database, 'voiceDebug'), snap => { voiceDebug = snap.val() === true; }, () => {});
  }
  if (!user) {
    giphyApiKey = '';
    currentProfile = null;
    fullscreenChatPreferenceInitialized = false;
    applyFullscreenChatAlwaysVisible(false);
    applyFullscreenClockVisible(false);
    updateSeasonalBackground();
    showAuth(accountDeleted ? 'Tài khoản này đã bị xoá.' : '');
    return;
  }
  profileUnsubscribe = onValue(ref(database, `users/${user.uid}`), snapshot => {
    const profile = snapshot.val();
    if (!profile) {
      accountDeleted = true;
      signOut(auth);
      showAuth('Tài khoản này đã bị xoá.');
      return;
    }
    currentProfile = profile;
    if (typeof applyVipPickerTabs === 'function') applyVipPickerTabs();
    const savedRecentEmojis = profile.settings?.recentChatEmojis;
    const savedRecentStickers = profile.settings?.recentChatStickers;
    if (Array.isArray(savedRecentEmojis)) {
      recentChatEmojis = savedRecentEmojis.filter(value => typeof value === 'string').slice(0,10);
      renderRecentChatEmoji();
    }
    if (Array.isArray(savedRecentStickers)) {
      recentChatStickers = savedRecentStickers.filter(id => chatStickers.some(sticker => sticker.id === id)).slice(0,10);
      renderRecentChatSticker();
    }
    if (typeof applyStickerGroupOrder === 'function') {
      const savedOrder = profile.settings?.stickerGroupOrder;
      const changed = JSON.stringify(savedOrder) !== JSON.stringify(stickerGroupOrder);
      stickerGroupOrder = Array.isArray(savedOrder) ? savedOrder.filter(id => chatStickerGroups.some(g => g.id === id)) : [];
      if (changed && typeof renderAllStickers === 'function') { renderAllStickers(); rebuildStickerGroupTabs(); }
    }
    // empty collection → auto-open the pack manager so the user picks packs
    if (stickerGroupOrder.length === 0 && typeof openStickerOrderEditor === 'function') {
      const openOnce = () => { if (chatEmojiPicker.hidden) return; openStickerOrderEditor(); };
      // don't auto-open here — the picker may not be visible yet; just hint
      toast('Chọn ✏️ trong tab Sticker để thêm bộ sticker bạn thích');
    }
    applyFullscreenClockVisible(profile.settings?.fullscreenClockVisible === true);
    const savedFullscreenChatPreference = profile.settings?.fullscreenChatAlwaysVisible;
    if (typeof savedFullscreenChatPreference === 'boolean') {
      applyFullscreenChatAlwaysVisible(savedFullscreenChatPreference);
    } else if (!fullscreenChatPreferenceInitialized) {
      const legacyPreference = localStorage.getItem(fullscreenChatAlwaysVisibleKey);
      const enabled = legacyPreference === 'true';
      applyFullscreenChatAlwaysVisible(enabled);
      if (legacyPreference !== null) saveFullscreenChatPreference(enabled,enabled);
    }
    fullscreenChatPreferenceInitialized = true;
    applyLanguage(profile.language === 'en' ? 'en' : 'vi');
    adminEventControl.hidden = profile.role !== 'admin';
    adminEventMode.value = getSeasonalPreviewMode();
    const voiceDebugControl = document.getElementById('admin-voice-debug-control');
    const voiceDebugToggle = document.getElementById('admin-voice-debug');
    if (voiceDebugControl && voiceDebugToggle) {
      voiceDebugControl.hidden = profile.role !== 'admin';
      voiceDebugToggle.checked = voiceDebug;
      if (!voiceDebugToggle.dataset.bound) {
        voiceDebugToggle.dataset.bound = '1';
        voiceDebugToggle.addEventListener('change', () => {
          if (currentProfile?.role !== 'admin') return;
          set(ref(database, 'voiceDebug'), voiceDebugToggle.checked).catch(e => toast('Không lưu được: ' + (e.message||e)));
        });
      }
    }
    if (typeof updateVoiceButton === 'function') setTimeout(updateVoiceButton,0);
    updateSeasonalBackground();
    if (profile.accountStatus === 'suspended') {
      showSuspended();
      return;
    }
    if (!profile.approved) {
      showPending();
      return;
    }
    if (!currentRoomCode) showLobby();
    syncReactionPermissions();
    const canManageUsers = profile.role === 'admin' || profile.role === 'moderator';
    adminButton.hidden = !canManageUsers;
    if (canManageUsers) {
      if (adminUsersUnsubscribe) adminUsersUnsubscribe();
      adminUsersUnsubscribe = onValue(ref(database, 'users'), renderAdminUsers);
    } else if (adminUsersUnsubscribe) {
      adminUsersUnsubscribe();
      adminUsersUnsubscribe = null;
    }
  });
});

async function deleteAccount(uid,profile) {
  if (currentProfile.role !== 'admin' || uid === currentUser.uid) return;
  const accountName = profile.displayName || profile.email;
  const deletePrompt = currentLanguage === 'en' ? `Delete account ${accountName}?` : `Xoá tài khoản ${accountName}?`;
  if (!confirm(deletePrompt)) return;
  await set(ref(database, `deletedAccounts/${uid}`), {
    email: profile.email,
    displayName: profile.displayName,
    deletedAt: serverTimestamp(),
    deletedBy: currentUser.uid
  });
  await remove(ref(database, `users/${uid}`));
  toast('Đã xoá hồ sơ tài khoản.');
}

function renderAdminUsers(snapshot) {
  const list = document.getElementById('admin-list');
  list.innerHTML = '';
  snapshot.forEach(child => {
    const profile = child.val();
    const row = document.createElement('div');
    row.className = 'admin-user';
    const suspended = profile.accountStatus === 'suspended';
    const roleOptions = currentProfile.role === 'admin'
      ? `<select class="role-select" aria-label="Vai trò"><option value="user" ${profile.role==='user'?'selected':''}>User</option><option value="moderator" ${profile.role==='moderator'?'selected':''}>Moderator</option><option value="admin" ${profile.role==='admin'?'selected':''}>Admin</option></select>`
      : `<span class="role-label">${escapeHtml(profile.role || 'user')}</span>`;
    row.innerHTML = `<div><b>${escapeHtml(profile.displayName || profile.email)}</b><span>${escapeHtml(profile.email)}</span>${roleOptions}</div><div class="admin-actions"><button class="btn vip-button ${profile.vip?'primary':''}" data-vip="${!!profile.vip}">${profile.vip?'Bỏ VIP':'Cho VIP'}</button><button class="btn approve-button ${profile.approved?'':'primary'}">${profile.approved?'Thu hồi':'Cho phép'}</button><button class="btn status-button">${suspended?'Kích hoạt':'Tạm dừng'}</button>${currentProfile.role==='admin'&&child.key!==currentUser.uid?'<button class="btn delete-user-button">Xoá tài khoản</button>':''}</div>`;
    const roleSelect = row.querySelector('.role-select');
    if (roleSelect) roleSelect.onchange = () => update(ref(database, `users/${child.key}`), { role: roleSelect.value });
    row.querySelector('.vip-button').onclick = () => update(ref(database, `users/${child.key}`), { vip: !profile.vip });
    row.querySelector('.approve-button').onclick = () => update(ref(database, `users/${child.key}`), { approved: !profile.approved,accountStatus:'active' });
    row.querySelector('.status-button').onclick = () => update(ref(database, `users/${child.key}`), { accountStatus:suspended?'active':'suspended',approved:suspended });
    const deleteButton = row.querySelector('.delete-user-button');
    if (deleteButton) deleteButton.onclick = () => deleteAccount(child.key,profile);
    list.appendChild(row);
  });
}

adminButton.onclick = () => {
  adminPanel.hidden = false;
};
adminEventMode.addEventListener('change',() => {
  if (currentProfile?.role !== 'admin') return;
  localStorage.setItem(seasonalPreviewStorageKey,adminEventMode.value);
  updateSeasonalBackground();
});
document.getElementById('admin-close').onclick = () => {
  adminPanel.hidden = true;
};

document.getElementById('pending-logout').onclick = () => signOut(auth);
document.getElementById('suspended-logout').onclick = () => signOut(auth);
document.getElementById('lobby-logout').onclick = () => signOut(auth);
document.getElementById('room-logout').onclick = () => signOut(auth);

async function renderRooms(snapshot) {
  const request = ++roomListRequest;
  const userId = currentUser.uid;
  const visitedRooms = [];
  snapshot.forEach(child => {
    visitedRooms.push({ code: child.key, lastVisited: child.val()?.lastVisited || 0 });
  });
  visitedRooms.sort((a,b) => b.lastVisited - a.lastVisited);
  if (!visitedRooms.length) {
    roomList.innerHTML = '<div class="empty-list">Bạn chưa truy cập phòng nào.</div>';
    return;
  }

  try {
    const rooms = await Promise.all(visitedRooms.map(async room => ({
      ...room,
      meta: (await get(ref(database, `rooms/${room.code}/meta`))).val()
    })));
    if (request !== roomListRequest || currentUser?.uid !== userId) return;
    roomList.innerHTML = '';
    let count = 0;
    rooms.forEach(({ code, meta }) => {
      if (!meta) return;
      count++;
      const item = document.createElement('button');
      item.className = 'room-item';
      item.innerHTML = `<div><b>${escapeHtml(meta.name)}</b><span>${meta.passwordHash ? '🔒 ' : ''}${translatePhrase('Mã')} ${code}</span></div><span>Vào →</span>`;
      item.onclick = () => openJoinRoom(code);
      roomList.appendChild(item);
    });
    if (!count) roomList.innerHTML = '<div class="empty-list">Bạn chưa truy cập phòng nào.</div>';
  } catch (error) {
    console.error(error);
    if (request === roomListRequest && currentUser?.uid === userId) {
      roomList.innerHTML = '<div class="empty-list">Không thể tải phòng đã truy cập.</div>';
    }
  }
}

document.getElementById('create-room-form').onsubmit = async event => {
  event.preventDefault();
  const name = document.getElementById('create-room-name').value.trim();
  const password = document.getElementById('create-room-password').value;
  if (!name) return toast('Vui lòng đặt tên phòng.');
  try {
    const passwordHash = password ? await hashPassword(password) : null;
    let code = '';
    for (let attempt = 0; attempt < 8; attempt++) {
      code = Math.random().toString(36).slice(2,8).toUpperCase();
      const exists = await get(ref(database, `rooms/${code}/meta`));
      if (!exists.exists()) break;
      code = '';
    }
    if (!code) return toast('Không tạo được mã phòng.');
    await set(ref(database, `rooms/${code}/meta`), {
      name,
      passwordHash,
      creatorUid: currentUser.uid,
      creatorName: currentProfile.displayName,
      createdAt: serverTimestamp()
    });
    if (password) await set(ref(database, `roomSecrets/${code}/password`),password);
    await set(ref(database, `rooms/${code}/state`), { media: null,time:0,playing:false,updatedBy:currentUser.uid });
    await markRoomJoined(code);
    enterRoom(code);
  } catch (error) {
    console.error(error);
    toast('Không tạo được phòng.');
  }
};

document.getElementById('join-room-form').onsubmit = event => {
  event.preventDefault();
  const code = document.getElementById('join-room-code').value.trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,8);
  if (code) openJoinRoom(code);
};

async function openJoinRoom(code) {
  try {
    const snapshot = await get(ref(database, `rooms/${code}/meta`));
    if (!snapshot.exists()) return toast('Không tìm thấy phòng này.');
    const meta = snapshot.val();
    if (meta.passwordHash) {
      const history = await get(ref(database, `users/${currentUser.uid}/roomHistory/${code}`));
      if (!history.exists()) {
        pendingJoinCode = code;
        joinPasswordModal.hidden = false;
        joinPasswordModal.classList.add('open');
        document.getElementById('join-password').value = '';
        document.getElementById('join-password').focus();
        return;
      }
    }
    await markRoomJoined(code);
    enterRoom(code);
  } catch (error) {
    console.error(error);
    toast('Không thể mở phòng.');
  }
}

document.getElementById('join-password-form').onsubmit = async event => {
  event.preventDefault();
  try {
    const password = document.getElementById('join-password').value;
    const snapshot = await get(ref(database, `rooms/${pendingJoinCode}/meta/passwordHash`));
    const expectedHash = snapshot.val();
    if (expectedHash !== await hashPassword(password)) return toast('Mật khẩu phòng không đúng.');
    await markRoomJoined(pendingJoinCode);
    joinPasswordModal.hidden = true;
    joinPasswordModal.classList.remove('open');
    enterRoom(pendingJoinCode);
  } catch (error) {
    console.error(error);
    toast('Không thể tham gia phòng.');
  }
};

document.getElementById('join-password-cancel').onclick = () => {
  joinPasswordModal.hidden = true;
  joinPasswordModal.classList.remove('open');
  pendingJoinCode = null;
};

function markRoomJoined(code) {
  return set(ref(database, `users/${currentUser.uid}/roomHistory/${code}`), {
    lastVisited: serverTimestamp()
  });
}

async function hashPassword(password) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2,'0')).join('');
}

function enterRoom(code) {
  cleanupRoom();
  currentRoomCode = code;
  resetFullscreenClockGeometry();
  updateSidebarWidth(getStoredSidebarWidth(code));
  clearMediaPlayer();
  setLightsOff(false);
  roomMemberNames = {};
  setReplyDraft(null);
  resetFullscreenMessagesPosition();
  knownMessageIds = new Set();
  messagesInitialized = false;
  knownReactionIds = new Set();
  reactionsInitialized = false;
  clearFullscreenMessageCards();
  fullscreenMiniChatMessages.replaceChildren();
  fullscreenMiniChat.style.removeProperty('width');
  fullscreenMiniChat.style.removeProperty('height');
  playlists = {};
  playlistPaths = {};
  playlistSourceIds = {};
  activePlaylistId = '';
  activePlaylistIndex = -1;
  playlistAutoPlay = false;
  playlistFailedItemKeys = new Set();
  historyItems = [];
  document.getElementById('room-code').textContent = code;
  document.getElementById('messages').innerHTML = '<div class="system-message">Tin nhắn được lưu trong phòng</div>';
  history.replaceState({},'',location.pathname + '?room=' + code);
  showRoom();

  const roomRef = ref(database, `rooms/${code}`);
  const metaRef = ref(database, `rooms/${code}/meta`);
  const stateRef = ref(database, `rooms/${code}/state`);
  const messagesRef = ref(database, `rooms/${code}/messages`);
  // one-shot sweep: delete chat messages older than 60 days (any member who
  // joins triggers it — RTDB has no built-in TTL)
  (async () => {
    try {
      const cutoff = Date.now() - 60 * 86400000;
      const snapshot = await get(messagesRef);
      const updates = {};
      snapshot.forEach(child => {
        if (getMessageTimestamp(child.val(),child.key) && getMessageTimestamp(child.val(),child.key) < cutoff) {
          updates[child.key] = null;
        }
      });
      if (Object.keys(updates).length) {
        await update(ref(database,`rooms/${code}/messages`),updates);
        console.info(`Đã dọn ${Object.keys(updates).length} tin nhắn quá 60 ngày.`);
      }
    } catch (error) {
      console.error('Dọn tin nhắn cũ lỗi:',error);
    }
  })();
  const membersRef = ref(database, `rooms/${code}/members`);
  const reactionsRef = ref(database, `rooms/${code}/reactions`);
  const typingRef = ref(database, `rooms/${code}/typing`);
  const seenRef = ref(database, `rooms/${code}/seen`);
  roomListeners.push(onValue(seenRef,snapshot => {
    roomSeenState = snapshot.val() || {};
    updateSeenIndicators();
  },() => {}));
  let playlistListenerPath = '';
  let playlistUnsubscribe = null;

  roomListeners.push(onValue(metaRef, snapshot => {
    currentRoomMeta = snapshot.val();
    if (!currentRoomMeta) {
      toast('Phòng đã bị xoá.');
      leaveRoom();
      return;
    }
    document.getElementById('room-name').textContent = currentRoomMeta.name;
    const canManageRoom = canManageCurrentRoom();
    const canRenameRoom = canManageRoom;
    const canDeleteRoom = canManageRoom;
    document.getElementById('rename-room-button').hidden = !canRenameRoom;
    document.getElementById('delete-room-button').hidden = !canDeleteRoom;
    document.getElementById('room-password-button').hidden = !canManageRoom;
    const canReadPrivatePlaylists = currentRoomMeta.creatorUid === currentUser.uid;
    const playlistPath = canReadPrivatePlaylists
      ? `rooms/${code}/playlists`
      : `rooms/${code}/playlists/public`;
    if (playlistPath !== playlistListenerPath) {
      if (playlistUnsubscribe) playlistUnsubscribe();
      playlistListenerPath = playlistPath;
      playlistUnsubscribe = onValue(ref(database,playlistPath),playlistSnapshot => {
        renderPlaylists(playlistSnapshot,canReadPrivatePlaylists);
      },error => {
        console.error(error);
        toast('Không thể tải playlist.');
      });
      roomListeners.push(playlistUnsubscribe);
    }
  }));

  roomListeners.push(onValue(stateRef, snapshot => {
    const state = snapshot.val();
    if (!state) return;
    if (state.media && (!currentMedia || currentMedia.type !== state.media.type || currentMedia.id !== state.media.id || currentMedia.url !== state.media.url)) {
      loadMedia(state.media,false);
    }
    if (state.updatedBy !== tabId) {
      applySync({ mediaType: state.media?.type || currentMedia?.type, time: state.time || 0, playing: !!state.playing, action: state.action, actorName: state.actorName, updatedAt: state.updatedAt });
    }
  }));

  roomListeners.push(onValue(messagesRef, renderMessages));
  roomListeners.push(onValue(membersRef, renderOnlineMembers));
  voiceWatchSpeakers();
  roomListeners.push(onValue(typingRef, snapshot => {
    typingSnapshot = snapshot;
    renderTypingIndicators();
    clearTimeout(typingExpiryTimer);
    typingExpiryTimer = setTimeout(renderTypingIndicators,5500);
  }, error => {
    console.error('Không thể tải trạng thái đang nhập:',error);
  }));
  roomListeners.push(onValue(reactionsRef, snapshot => {
    const isInitial = !reactionsInitialized;
    snapshot.forEach(child => {
      if (!isInitial && !knownReactionIds.has(child.key)) {
        const reaction = child.val();
        if (reaction.uid !== currentUser.uid) showReaction(reaction.reaction,reaction.name);
      }
      knownReactionIds.add(child.key);
    });
    reactionsInitialized = true;
  }));

  const memberRef = ref(database, `rooms/${code}/members/${currentUser.uid}`);
  set(memberRef, { name: currentProfile.displayName,vip:!!currentProfile.vip,joinedAt:serverTimestamp() });
  onDisconnect(memberRef).remove();
  const ownTypingRef = ref(database, `rooms/${code}/typing/${currentUser.uid}`);
  onDisconnect(ownTypingRef).remove();
  // entering a room kills any stale voice state a previous tab left behind —
  // a ghost tab sharing our uid keeps old listeners alive and answers offers
  // meant for us, causing endless renegotiation loops
  remove(ref(database, `rooms/${code}/voiceSignal/${currentUser.uid}`)).catch(()=>{});
  remove(ref(database, `rooms/${code}/voice/listeners/${currentUser.uid}`)).catch(()=>{});
  remove(ref(database, `rooms/${code}/voice/speakers/${currentUser.uid}`)).catch(()=>{});
}

function renderOnlineMembers(snapshot) {
  const onlineUsers = document.getElementById('online-users');
  roomMemberNames = {};
  document.getElementById('member-count').textContent = snapshot.size;
  onlineUsers.innerHTML = '';
  snapshot.forEach(child => {
    const member = child.val();
    const name = member.name || 'Người xem';
    roomMemberNames[child.key] = name;
    const card = document.createElement('div');
    card.className = 'online-user';
    card.dataset.uid = child.key;
    card.innerHTML = `<div class="online-avatar">${escapeHtml(name.trim()[0]?.toUpperCase() || 'U')}</div><div class="online-name">${escapeHtml(name)}</div>`;
    onlineUsers.appendChild(card);
  });
  voiceRenderSpeakingState(); // restore voice badges after chips re-render
}

// ===================== VOICE CALL (P2P WebRTC, VIP only) =====================
// STUN + TURN free (Metered.ca Open Relay, 500MB/tháng, region Singapore)
const ICE_SERVERS = [
  { urls: 'stun:stun.relay.metered.ca:80' },
  { urls: 'turn:sg.relay.metered.ca:80', username: '3758b28564078ec499594a7e', credential: 'PvaXmpCrT0Z+iPc4' },
  { urls: 'turn:sg.relay.metered.ca:80?transport=tcp', username: '3758b28564078ec499594a7e', credential: 'PvaXmpCrT0Z+iPc4' },
  { urls: 'turn:sg.relay.metered.ca:443', username: '3758b28564078ec499594a7e', credential: 'PvaXmpCrT0Z+iPc4' },
  { urls: 'turns:sg.relay.metered.ca:443?transport=tcp', username: '3758b28564078ec499594a7e', credential: 'PvaXmpCrT0Z+iPc4' }
];
const VOICE_MAX_SPEAKERS = 5;
let voicePeers = {};          // uid -> { pc, audioEl, stream, pendingCandidates, polite }
let voiceLocalStream = null;
let voiceEnabled = false;
let voiceMuted = false;
let voiceSpeakerIds = {};     // uid -> true (from RTDB)
let voiceListenerIds = {};    // uid -> true (listen-only participants)
let voiceAnalyserCtx = null;
let voiceLocalAnalyser = null;
let voiceSpeakingSelf = false;
let voiceLongPressTriggered = false;
let voiceSignalRef = null;
let voiceSignalUnsub = null;
let voiceSpeakingUnsubs = [];
let voiceAnalyserTimer = null;
// uid -> tab id currently registered in RTDB (maintained by voiceWatchSpeakers);
// signals from a different tab of the same uid are ghost-tab noise — dropped
let voicePeerTabs = {};
// current voice session's inbox id — old sessions' messages are never read
let voiceSessionId = null;
// uid -> receiver's current session inbox id (from their registration)
let voicePeerSessions = {};
// uid -> boolean: remote users' mute state (from voice/state node)
let voiceRemoteMuted = {};
// admin switch (global /voiceDebug node) — when true, all users see "Copy log"
// in the voice menu and the "Voice lỗi" debug chip; when false/absent, hidden
let voiceDebug = false;
// unique per tab/page load — used to detect and evict ghost tabs sharing our uid
const VOICE_TAB_ID = Math.random().toString(36).slice(2) + Date.now().toString(36);
// version derived from the ?v= query on our own script tag — can never drift
const VOICE_VERSION = (() => {
  try {
    const m = (document.querySelector('script[src*="app.js"]')?.src || '').match(/v=(\w+)/);
    return m ? m[1] : 'unknown';
  } catch(e) { return 'unknown'; }
})();
function uid_key_of(p) {
  return Object.keys(voicePeers).find(k => voicePeers[k] === p)?.slice(0,6) || '?';
}

function voiceSupported() {
  return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.RTCPeerConnection);
}

function voiceMyVip() { return !!currentProfile?.vip; }

function updateVoiceButton() {
  const btn = document.getElementById('voice-toggle');
  if (!btn) return;
  const can = voiceSupported() && !!currentRoomCode;
  btn.hidden = !can;
  const amSpeaker = voiceEnabled && !!voiceLocalStream;
  btn.classList.toggle('active', amSpeaker);
  btn.classList.toggle('muted', amSpeaker && voiceMuted);
  btn.classList.toggle('listening', voiceEnabled && !amSpeaker);
  btn.title = !voiceEnabled
    ? (voiceMyVip() ? 'Đàm thoại' : 'Nghe voice call')
    : (amSpeaker
        ? (voiceMuted ? 'Bật mic (giữ/chuột phải)' : 'Tắt mic (giữ/chuột phải)')
        : (voiceMyVip() ? 'Đang nghe — giữ/chuột phải để mở mic, chạm để thoát' : 'Đang nghe — chạm để thoát'));
  btn.innerHTML = !voiceEnabled ? '🎙' : (amSpeaker ? '🎙' : '🎙');
  btn.classList.toggle('mic-off', amSpeaker && voiceMuted);
}

function voiceSpeakerCount() { return Object.keys(voiceSpeakerIds).length; }

function voiceShowJoinMenu() {
  const existing = document.getElementById('voice-menu');
  if (existing) { existing.remove(); return; }
  const menu = document.createElement('div');
  menu.id = 'voice-menu';
  menu.className = 'voice-menu';
  const isVip = voiceMyVip();
  // VIP sees only "Đàm thoại" — if mic slots are full they join muted (still
  // hear everything, can unmute when a slot frees up). No separate listen mode.
  menu.innerHTML = '<div style="padding:4px 10px 2px;font-size:10px;color:#8b8f9c;letter-spacing:.5px;">VOICE v' + VOICE_VERSION + '</div>' + (isVip
    ? `<button class="voice-menu-item" data-act="speak"><span>🎙</span>Đàm thoại</button>`
    : `<button class="voice-menu-item" data-act="listen"><span>👂</span>Nghe voice call</button>`);
  menu.querySelectorAll('.voice-menu-item').forEach(btn => {
    btn.onclick = () => {
      menu.remove();
      voiceToggle(btn.dataset.act === 'speak' ? 'auto' : 'listen');
    };
  });
  document.body.appendChild(menu);
  const rect = document.getElementById('voice-toggle').getBoundingClientRect();
  menu.style.left = Math.max(8, rect.left + rect.width / 2 - menu.offsetWidth / 2) + 'px';
  menu.style.top = (rect.top - menu.offsetHeight - 10) + 'px';
}

function voiceShowInCallMenu() {
  const existing = document.getElementById('voice-menu');
  if (existing) { existing.remove(); return; }
  const menu = document.createElement('div');
  menu.id = 'voice-menu';
  menu.className = 'voice-menu';
  const amSpeaker = !!voiceLocalStream;
  const items = [];
  if (amSpeaker) items.push(voiceMuted
    ? '<button class="voice-menu-item" data-act="unmute"><span>🎙</span>Bật mic</button>'
    : '<button class="voice-menu-item" data-act="mute"><span>🔇</span>Tắt mic</button>');
  else if (voiceMyVip()) items.push('<button class="voice-menu-item" data-act="claim"><span>🎙</span>Mở mic nói</button>');
  if (voiceDebug) items.push('<button class="voice-menu-item" data-act="copylog"><span>📋</span>Copy log</button>');
  items.push('<button class="voice-menu-item danger" data-act="leave"><span>↩</span>Rời voice call</button>');
  menu.innerHTML = items.join('');
  menu.querySelectorAll('.voice-menu-item').forEach(btn => {
    btn.onclick = () => {
      const act = btn.dataset.act;
      if (act === 'copylog') {
        const text = window.getVoiceLog();
        const done = () => menu.remove();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done).catch(() => voiceFallbackCopy(text, done));
        } else voiceFallbackCopy(text, done);
        toast(text ? `Đã copy ${text.split('\n').length} dòng log` : 'Log trống');
        return;
      }
      menu.remove();
      if (act === 'mute') voiceToggleMute();
      else if (act === 'unmute') voiceToggleMute();
      else if (act === 'claim') voiceToggleMute();
      else if (act === 'leave') voiceLeave();
    };
  });
  document.body.appendChild(menu);
  const rect = document.getElementById('voice-toggle').getBoundingClientRect();
  menu.style.left = Math.max(8, rect.left + rect.width / 2 - menu.offsetWidth / 2) + 'px';
  menu.style.top = (rect.top - menu.offsetHeight - 10) + 'px';
}

async function voiceToggle(mode = 'auto') {
  if (!voiceSupported()) return toast('Trình duyệt không hỗ trợ voice call');
  if (!currentRoomCode || !currentUser) return;
  if (!voiceEnabled) {
    const wantSpeak = voiceMyVip() && mode !== 'listen';
    if (wantSpeak) {
      const count = voiceSpeakerCount();
      if (count >= VOICE_MAX_SPEAKERS && !voiceSpeakerIds[currentUser.uid]) {
        // mic slots full — join muted (still registered as speaker so the
        // listen→speak transition bug can't happen; unmute when a slot frees)
        toast(`Đã đủ ${VOICE_MAX_SPEAKERS} mic — bạn vào với mic tắt, nghe vẫn bình thường`);
        try {
          voiceLocalStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true } });
          voiceMuted = true;
          voiceLocalStream.getAudioTracks().forEach(t => { t.enabled = false; });
        } catch (e) {
          voiceLocalStream = null;
          voiceMuted = true;
        }
      } else {
        try {
          voiceLocalStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true } });
          voiceMuted = false;
        } catch (e) {
          // mic denied → join as muted speaker without stream
          voiceLocalStream = null;
          voiceMuted = true;
        }
      }
    } else {
      // listen-only (non-VIP)
      voiceLocalStream = null;
      voiceMuted = true;
    }
    voiceEnabled = true;
    if (voiceLocalStream) {
      _vlog('joined as SPEAKER (muted:' + voiceMuted + '), participants:', voiceSpeakerCount());
    } else {
      _vlog('joined as LISTENER, participants:', voiceSpeakerCount());
    }
    // VIPs always register as speakers (even muted/no-mic) — listeners are
    // reserved for non-VIPs, avoiding the listen→speak transition bug entirely
    voiceSessionId = push(ref(database, `rooms/${currentRoomCode}/voiceSignal`)).key;
    const reg = { name: currentProfile.displayName || (voiceLocalStream ? 'VIP' : 'Người nghe'), tab: VOICE_TAB_ID, sid: voiceSessionId, joinedAt: serverTimestamp() };
    if (voiceLocalStream || voiceMyVip()) {
      await set(ref(database, `rooms/${currentRoomCode}/voice/speakers/${currentUser.uid}`), reg);
      onDisconnect(ref(database, `rooms/${currentRoomCode}/voice/speakers/${currentUser.uid}`)).remove();
    } else {
      await set(ref(database, `rooms/${currentRoomCode}/voice/listeners/${currentUser.uid}`), reg);
      onDisconnect(ref(database, `rooms/${currentRoomCode}/voice/listeners/${currentUser.uid}`)).remove();
    }
    // tab takeover: watch our own registration — if a NEWER tab takes over our
    // uid, this (ghost) tab leaves voice immediately
    voiceWatchOwnRegistration();
    // watch everyone's mute state for remote badges
    roomListeners.push(onValue(ref(database, `rooms/${currentRoomCode}/voice/state`), snap => {
      voiceRemoteMuted = {};
      snap.forEach(child => { voiceRemoteMuted[child.key] = !!(child.val()||{}).muted; });
      voiceRenderSpeakingState();
    }));
    await voiceStartSignalListener();
    voiceConnectToExistingSpeakers();
    voiceStartAnalyser();
  } else {
    voiceLeave();
  }
  updateVoiceButton();
  renderVoiceRoster();
}

function voiceToggleMute() {
  if (!voiceEnabled) return;
  if (voiceLocalStream) {
    voiceMuted = !voiceMuted;
    voiceLocalStream.getAudioTracks().forEach(t => { t.enabled = !voiceMuted; });
    // broadcast mute state so other users' badges update
    set(ref(database, `rooms/${currentRoomCode}/voice/state/${currentUser.uid}`), { muted: voiceMuted }).catch(()=>{});
  } else if (voiceMyVip()) {
    // VIP without a stream (mic denied or track lost): try to acquire one
    if (voiceSpeakerCount() >= VOICE_MAX_SPEAKERS && !voiceSpeakerIds[currentUser.uid]) return toast(`Đã đủ ${VOICE_MAX_SPEAKERS} mic`);
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true } }).then(async stream => {
      voiceLocalStream = stream;
      voiceMuted = false;
      await set(ref(database, `rooms/${currentRoomCode}/voice/speakers/${currentUser.uid}`), { name: currentProfile.displayName || 'VIP', tab: VOICE_TAB_ID, sid: voiceSessionId, joinedAt: serverTimestamp() });
      onDisconnect(ref(database, `rooms/${currentRoomCode}/voice/speakers/${currentUser.uid}`)).remove();
      // renegotiate: add mic track to existing peers
      Object.values(voicePeers).forEach(p => {
        p.canOffer = true; // claiming mic requires renegotiation offers
        try { stream.getTracks().forEach(t => p.pc.addTrack(t, stream)); } catch(e){}
      });
      updateVoiceButton();
      renderVoiceRoster();
      voiceStartAnalyser();
    }).catch(() => toast('Không truy cập được micro'));
    return;
  }
  updateVoiceButton();
  renderVoiceRoster();
}

function voiceLeave() {
  voiceEnabled = false;
  voiceMuted = false;
  if (voiceSignalUnsub) { voiceSignalUnsub(); voiceSignalUnsub = null; }
  voiceSpeakingUnsubs.forEach(u => { try { u(); } catch(e){} });
  voiceSpeakingUnsubs = [];
  if (voiceAnalyserTimer) { clearInterval(voiceAnalyserTimer); voiceAnalyserTimer = null; }
  Object.keys(voicePeers).forEach(uid => voiceClosePeer(uid));
  if (voiceLocalStream) { voiceLocalStream.getTracks().forEach(t => t.stop()); voiceLocalStream = null; }
  if (currentRoomCode && currentUser) {
    remove(ref(database, `rooms/${currentRoomCode}/voice/speakers/${currentUser.uid}`));
    remove(ref(database, `rooms/${currentRoomCode}/voice/listeners/${currentUser.uid}`));
    remove(ref(database, `rooms/${currentRoomCode}/voice/state/${currentUser.uid}`));
    // session-scoped inbox dies with its session
    if (voiceSessionId) remove(ref(database, `rooms/${currentRoomCode}/voiceSignal/${currentUser.uid}/${voiceSessionId}`));
  }
  voiceSpeakerIds = {};
  voiceListenerIds = {};
  voiceSpeakingSelf = false;
  document.querySelectorAll('.online-user.speaking').forEach(el => el.classList.remove('speaking'));
  renderVoiceRoster();
  updateVoiceButton();
}

function voiceClosePeer(uid) {
  const p = voicePeers[uid];
  if (!p) return;
  if (p.watchdog) { clearTimeout(p.watchdog); p.watchdog = null; }
  try { p.pc.close(); } catch(e){}
  if (p.audioEl) { p.audioEl.srcObject = null; p.audioEl.remove(); }
  delete voicePeers[uid];
}

function voiceEnsurePeer(uid, polite) {
  const existing = voicePeers[uid];
  if (existing) {
    // peer from a previous session is dead — discard and recreate
    if (existing.pc.connectionState === 'closed' || existing.pc.signalingState === 'closed') {
      voiceClosePeer(uid);
    } else return existing;
  }
  const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
  const p = { pc, audioEl: null, stream: null, pendingCandidates: [], polite: !!polite, canOffer: !polite, makingOffer: false, ignoreOffer: false, born: Date.now() };
  voicePeers[uid] = p;
  if (voiceLocalStream) {
    voiceLocalStream.getTracks().forEach(t => pc.addTrack(t, voiceLocalStream));
  } else {
    pc.addTransceiver('audio', { direction: 'recvonly' });
  }
  pc.onicecandidate = event => {
    if (event.candidate) voiceSendSignal(uid, { type:'candidate', candidate: event.candidate.toJSON() });
  };
  pc.oniceconnectionstatechange = () => _vlog('ICE', uid.slice(0,6), pc.iceConnectionState);
  pc.ontrack = event => {
    _vlog('TRACK received from', uid.slice(0,6));
    p.stream = event.streams[0] || new MediaStream([event.track]);
    event.track.onmute = () => _vlog('remote track MUTED from', uid.slice(0,6), '(no audio frames arriving)');
    event.track.onunmute = () => _vlog('remote track unmuted — audio flowing', uid.slice(0,6));
    if (!p.audioEl) {
      p.audioEl = document.createElement('audio');
      p.audioEl.autoplay = true;
      p.audioEl.dataset.peerUid = uid;
      document.body.appendChild(p.audioEl);
    }
    p.audioEl.srcObject = p.stream;
    p.audioEl.play().then(() => {
      _vlog('audio PLAYING for', uid.slice(0,6));
    }).catch(e => {
      // autoplay blocked → start muted (always allowed), unmute on next tap
      _vlog('play() blocked:', e.name, '— starting muted, tap to unmute');
      p.playBlocked = true;
      p.audioEl.muted = true;
      p.audioEl.play().catch(()=>{});
    });
    try {
      if (!voiceAnalyserCtx) voiceAnalyserCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (voiceAnalyserCtx.state === 'suspended') voiceAnalyserCtx.resume().catch(()=>{});
      p.analyser = voiceAnalyserCtx.createAnalyser();
      p.analyser.fftSize = 512;
      voiceAnalyserCtx.createMediaStreamSource(p.stream).connect(p.analyser);
    } catch(e){}
  };
  pc.onconnectionstatechange = () => {
    _vlog('peer', uid.slice(0,6), 'state:', pc.connectionState);
    if (pc.connectionState === 'failed') {
      voiceClosePeer(uid);
      if (voiceEnabled && (voiceSpeakerIds[uid] || voiceListenerIds[uid])) voiceConnectToSpeaker(uid);
    }
  };
  // watchdog: a peer stuck non-connected for 12s is a deadlock — discard and
  // redial (covers lost answers, glare deadlocks, candidates never arriving)
  p.watchdog = setTimeout(() => {
    if (voicePeers[uid] !== p || !voiceEnabled) return;
    const st = pc.connectionState;
    if (st !== 'connected' && st !== 'closed') {
      _vlog('watchdog: peer', uid.slice(0,6), 'stuck in', st, '— redialing');
      voiceClosePeer(uid);
      voiceConnectToSpeaker(uid);
    }
  }, 12000);
  pc.onnegotiationneeded = async () => {
    // only the deterministic initiator offers; receivers never offer, which
    // prevents offer-glare loops when both sides create peers simultaneously
    if (!p.canOffer) return;
    try {
      p.makingOffer = true;
      await pc.setLocalDescription();
      voiceSendSignal(uid, { type:'offer', sdp: pc.localDescription.sdp });
    } catch(e){}
    finally { p.makingOffer = false; }
  };
  return p;
}

async function voiceHandleSignal(fromUid, msg) {
  if (!voiceEnabled) { _vlog('signal DROPPED (voice off) from', fromUid.slice(0,6)); return; }
  if (!roomMemberNames[fromUid]) { _vlog('signal DROPPED (member unknown) from', fromUid.slice(0,6)); return; }
  // NOTE: no peer-discard here. A re-offer on an existing (even connecting)
  // peer is handled by the perfect-negotiation path below — tearing down a
  // connecting peer resets ICE and causes a never-connects loop.
  const iAmInitiator = currentUser.uid < fromUid;
  const p = voiceEnsurePeer(fromUid, !iAmInitiator);
  const pc = p.pc;
  try {
    if (msg.type === 'offer') {
      const offerCollision = p.makingOffer || pc.signalingState !== 'stable';
      p.ignoreOffer = !p.polite && offerCollision;
      if (p.ignoreOffer) {
        _vlog('impolite glare — ignoring offer from', fromUid.slice(0,6));
        // re-assert our own offer so the other side doesn't wait forever
        // (their answer to our earlier offer may have died with an old inbox)
        if (pc.localDescription && pc.localDescription.type === 'offer') {
          voiceSendSignal(fromUid, { type:'offer', sdp: pc.localDescription.sdp });
        }
        return;
      }
      if (offerCollision) {
        const rollback = Promise.resolve(pc.setLocalDescription({ type:'rollback' }));
        await rollback.catch(()=>{});
      }
      await pc.setRemoteDescription({ type:'offer', sdp: msg.sdp });
      for (const c of p.pendingCandidates.splice(0)) { try { await pc.addIceCandidate(c); } catch(e){} }
      await pc.setLocalDescription();
      voiceSendSignal(fromUid, { type:'answer', sdp: pc.localDescription.sdp });
    } else if (msg.type === 'answer') {
      if (pc.signalingState === 'have-local-offer') {
        await pc.setRemoteDescription({ type:'answer', sdp: msg.sdp });
        for (const c of p.pendingCandidates.splice(0)) { try { await pc.addIceCandidate(c); } catch(e){} }
        _vlog('answer applied, waiting for ICE');
      } else {
        _vlog('answer ignored, state:', pc.signalingState);
      }
    } else if (msg.type === 'candidate') {
      if (pc.remoteDescription) { try { await pc.addIceCandidate(msg.candidate); } catch(e){} }
      else p.pendingCandidates.push(msg.candidate);
    }
  } catch(e) { _vlog('SIGNAL ERROR', String(e)); }
}

const voiceLogBuffer = [];
const _vlog = (...args) => {
  const line = new Date().toLocaleTimeString() + ' ' + args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
  voiceLogBuffer.push(line);
  if (voiceLogBuffer.length > 200) voiceLogBuffer.shift();
  console.log('[voice]', ...args);
};
window.getVoiceLog = () => voiceLogBuffer.join('\n');
function voiceFallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;opacity:0;';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch(e){}
  ta.remove();
  done();
}
function voiceSendSignal(toUid, payload) {
  _vlog('send ->', toUid, payload.type);
  if (!currentRoomCode || !currentUser) return;
  // deliver into the receiver's CURRENT session inbox (session-scoped);
  // if we haven't seen their registration yet, dial into their base inbox —
  // their onChildAdded on their own session path won't see it, but the
  // participants watcher will trigger a fresh dial anyway
  const sid = voicePeerSessions[toUid];
  if (!sid) { _vlog('no session inbox yet for', toUid.slice(0,6), '- skipping signal'); return; }
  push(ref(database, `rooms/${currentRoomCode}/voiceSignal/${toUid}/${sid}`), { from: currentUser.uid, tab: VOICE_TAB_ID, v: VOICE_VERSION, payload: JSON.stringify(payload), createdAt: serverTimestamp() })
    .catch(e => _vlog('SIGNAL WRITE FAILED to', toUid.slice(0,6), String(e && e.message || e), '- run: firebase deploy --only database'));
}

async function voiceStartSignalListener() {
  if (voiceSignalUnsub) { voiceSignalUnsub(); voiceSignalUnsub = null; }
  // session-scoped inbox: each voice session listens on its own path
  // voiceSignal/{uid}/{sessionId}. Old-session messages live under old
  // sessionIds and are never read again — no time-based filtering (push keys
  // come from the SENDER's clock; clock skew misfiled fresh offers as backlog)
  // CRITICAL: reuse the sessionId generated in voiceToggle — the registration's
  // `sid` MUST equal the inbox we listen on, or senders write into an inbox
  // nobody reads (that was the voice38 total-silence bug)
  if (!voiceSessionId) voiceSessionId = push(ref(database, `rooms/${currentRoomCode}/voiceSignal`)).key;
  const signalRef = ref(database, `rooms/${currentRoomCode}/voiceSignal/${currentUser.uid}/${voiceSessionId}`);
  voiceSignalRef = signalRef;
  _vlog('listening on session inbox', voiceSessionId.slice(0,8));
  get(signalRef).catch(e => _vlog('INBOX READ FAILED —', String(e && e.message || e), '- run: firebase deploy --only database'));
  voiceSignalUnsub = onChildAdded(signalRef, async snapshot => {
    const raw = snapshot.val() || {};
    _vlog('signal received', { from: raw.from, v: raw.v, type: (raw.payload||'').slice(0,20) });
    const msg = snapshot.val();
    if (!msg || msg.from === currentUser.uid) return;
    // ghost-tab filter: signals MUST carry the sender's tab id AND match the
    // tab currently registered in RTDB. Missing tab = old-code tab (ghost) —
    // its signals are poison (competing answers corrupt the real session).
    const ownerTab = voicePeerTabs[msg.from];
    if (!msg.tab || (ownerTab && msg.tab !== ownerTab)) {
      _vlog('drop signal from ghost/old-code tab of', msg.from.slice(0,6), msg.tab ? '(stale tab)' : '(no tab id)');
      remove(ref(database, `rooms/${currentRoomCode}/voiceSignal/${currentUser.uid}/${voiceSessionId}/${snapshot.key}`));
      return;
    }
    try {
      const parsed = JSON.parse(msg.payload);
      await voiceHandleSignal(msg.from, parsed);
    } catch(e){ _vlog('payload parse error', String(e)); }
    remove(ref(database, `rooms/${currentRoomCode}/voiceSignal/${currentUser.uid}/${voiceSessionId}/${snapshot.key}`));
  });
}

function voiceConnectToSpeaker(uid) {
  if (!voiceEnabled || uid === currentUser.uid || voicePeers[uid]) return;
  // deterministic initiator: smaller uid creates the offer
  const iAmInitiator = currentUser.uid < uid;
  const p = voiceEnsurePeer(uid, !iAmInitiator);
  if (iAmInitiator) {
    _vlog('dialing', uid.slice(0,6), 'as initiator');
    if (p.pc.signalingState === 'stable' && !p.makingOffer) {
      p.pc.onnegotiationneeded();
    }
  } else {
    _vlog('peer', uid.slice(0,6), 'created as receiver');
    // safety net: if the initiator never dials (mobile backgrounded, missed
    // the rejoin event, dead peer on their side), take over negotiation after
    // a grace period — perfect negotiation resolves the possible glare
    setTimeout(() => {
      if (voicePeers[uid] !== p || !voiceEnabled) return;
      if (p.pc.connectionState === 'connected' || p.pc.connectionState === 'connecting') return;
      if (p.pc.signalingState === 'stable' && !p.makingOffer) {
        _vlog('initiator silent — taking over negotiation for', uid.slice(0,6));
        p.canOffer = true; // receivers can't offer by default — grant it for the takeover
        p.pc.onnegotiationneeded();
      }
    }, 3000);
  }
}

function voiceConnectToExistingSpeakers() {
  Object.keys(voiceSpeakerIds).forEach(uid => voiceConnectToSpeaker(uid));
  Object.keys(voiceListenerIds).forEach(uid => voiceConnectToSpeaker(uid));
}

function voiceWatchSpeakers() {
  // called on room enter — watch both speakers and listeners; everyone dials everyone
  const participantsRef = ref(database, `rooms/${currentRoomCode}/voice`);
  const previousTabs = {};   // uid -> tab id last seen in their registration
  const unsub = onValue(participantsRef, snapshot => {
    const previousSpeakers = { ...voiceSpeakerIds };
    const previousListeners = { ...voiceListenerIds };
    const previousSessions = { ...voicePeerSessions };
    const newTabs = {};
    const newSessions = {};
    voiceSpeakerIds = {};
    snapshot.child('speakers').forEach(child => { voiceSpeakerIds[child.key] = true; newTabs[child.key] = (child.val()||{}).tab || null; newSessions[child.key] = (child.val()||{}).sid || null; });
    voiceListenerIds = {};
    snapshot.child('listeners').forEach(child => { voiceListenerIds[child.key] = true; newTabs[child.key] = (child.val()||{}).tab || null; newSessions[child.key] = (child.val()||{}).sid || null; });
    voicePeerTabs = newTabs;
    voicePeerSessions = newSessions;
    const speakersChanged = JSON.stringify(Object.keys(previousSpeakers).sort()) !== JSON.stringify(Object.keys(voiceSpeakerIds).sort());
    const listenersChanged = JSON.stringify(Object.keys(previousListeners).sort()) !== JSON.stringify(Object.keys(voiceListenerIds).sort());
    if (speakersChanged || listenersChanged) {
      _vlog('participants changed — speakers:', Object.keys(voiceSpeakerIds).map(u => u.slice(0,6)).join(',') || 'none',
        '| listeners:', Object.keys(voiceListenerIds).map(u => u.slice(0,6)).join(',') || 'none');
    }
    // anyone who left voice: tear down our peer to them, so a later rejoin
    // starts a fresh connection instead of deadlocking on a stale one
    Object.keys(previousSpeakers).concat(Object.keys(previousListeners)).forEach(uid => {
      if (uid !== currentUser.uid && !voiceSpeakerIds[uid] && !voiceListenerIds[uid] && voicePeers[uid]) {
        _vlog('participant left — closing peer', uid.slice(0,6));
        voiceClosePeer(uid);
      }
    });
    // same uid but NEW tab id OR NEW session id (left + rejoined in the same
    // tab): the old peer object is tied to their dead session — rebuild it
    Object.keys(newTabs).forEach(uid => {
      if (uid === currentUser.uid) return;
      const tabChanged = previousTabs[uid] && newTabs[uid] && previousTabs[uid] !== newTabs[uid];
      const sidChanged = previousSessions[uid] && newSessions[uid] && previousSessions[uid] !== newSessions[uid];
      if ((tabChanged || sidChanged) && voicePeers[uid]) {
        _vlog('peer re-registered (' + (tabChanged ? 'new tab' : 'new session') + ') — rebuilding connection', uid.slice(0,6));
        voiceClosePeer(uid);
        if (voiceEnabled) voiceConnectToSpeaker(uid);
      }
    });
    Object.keys(newTabs).forEach(uid => { previousTabs[uid] = newTabs[uid]; previousSessions[uid] = newSessions[uid]; });
    if (voiceEnabled) {
      Object.keys(voiceSpeakerIds).forEach(uid => { if (!previousSpeakers[uid] && !previousListeners[uid] && uid !== currentUser.uid) voiceConnectToSpeaker(uid); });
      Object.keys(voiceListenerIds).forEach(uid => { if (!previousSpeakers[uid] && !previousListeners[uid] && uid !== currentUser.uid) voiceConnectToSpeaker(uid); });
    }
    renderVoiceRoster();
  });
  roomListeners.push(unsub);
}

let voiceOwnRegUnsub = null;
function voiceWatchOwnRegistration() {
  if (voiceOwnRegUnsub) { try { voiceOwnRegUnsub(); } catch(e){} voiceOwnRegUnsub = null; }
  const regRef = ref(database, `rooms/${currentRoomCode}/voice`);
  voiceOwnRegUnsub = onValue(regRef, snapshot => {
    if (!voiceEnabled) return;
    const mine = snapshot.child('speakers/' + currentUser.uid).val() || snapshot.child('listeners/' + currentUser.uid).val();
    if (mine && mine.tab && mine.tab !== VOICE_TAB_ID) {
      _vlog('another tab took over our voice slot — leaving');
      voiceLeave();
    }
  });
  roomListeners.push(voiceOwnRegUnsub);
}

function voiceStartAnalyser() {
  try {
    if (!voiceAnalyserCtx) voiceAnalyserCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (voiceAnalyserCtx.state === 'suspended') voiceAnalyserCtx.resume().catch(()=>{});
    if (voiceLocalStream) {
      const analyser = voiceAnalyserCtx.createAnalyser();
      analyser.fftSize = 512;
      voiceAnalyserCtx.createMediaStreamSource(voiceLocalStream).connect(analyser);
      voiceLocalAnalyser = analyser;
    }
  } catch(e){}
  if (!voiceAnalyserTimer) {
    const data = new Uint8Array(256);
    voiceAnalyserTimer = setInterval(() => {
      // self
      if (voiceLocalAnalyser && !voiceMuted) {
        voiceLocalAnalyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        voiceSpeakingSelf = (sum / data.length) > 12;
      } else voiceSpeakingSelf = false;
      // remotes
      Object.keys(voicePeers).forEach(uid => {
        const p = voicePeers[uid];
        if (!p.analyser || !p.audioEl || !p.audioEl.srcObject) { p.speaking = false; return; }
        try {
          p.analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) sum += data[i];
          p.speaking = (sum / data.length) > 12;
        } catch(e){ p.speaking = false; }
      });
      voiceRenderSpeakingState();
    }, 250);
  }
}

setInterval(() => {
  // show debug chip whenever voice is on but no remote audio is flowing
  // (only while the admin voice-debug switch is on)
  const hasAudio = Object.values(voicePeers).some(p => p.audioEl && p.audioEl.srcObject);
  const stuck = voiceEnabled && voiceDebug && !hasAudio;
  let chip = document.getElementById('voice-log-chip');
  if (stuck && voiceEnabled && !chip) {
    chip = document.createElement('button');
    chip.id = 'voice-log-chip';
    chip.textContent = '⚠ Voice lỗi — chạm để copy log';
    chip.style.cssText = 'position:fixed;bottom:70px;right:14px;z-index:9999;padding:8px 12px;border-radius:10px;border:0;background:#e85d75;color:#fff;font-size:12px;';
    chip.onclick = () => {
      const text = window.getVoiceLog();
      const done = () => { chip.remove(); toast(text ? `Đã copy ${text.split('\n').length} dòng log` : 'Log trống'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => voiceFallbackCopy(text, done));
      else voiceFallbackCopy(text, done);
    };
    document.body.appendChild(chip);
  } else if (!stuck && chip) chip.remove();
}, 4000);

function voiceRenderSpeakingState() {
  // per-user voice badge on the online-users chips
  document.querySelectorAll('.online-user').forEach(el => {
    const uid = el.dataset.uid;
    const speaking = (uid === currentUser.uid) ? voiceSpeakingSelf : !!(voicePeers[uid] && voicePeers[uid].speaking);
    el.classList.toggle('speaking', !!speaking);
    // badge: mic (muted variant) for speakers, ear for listen-only (non-VIP)
    let badge = el.querySelector('.voice-badge');
    const inVoice = (uid === currentUser.uid) ? voiceEnabled : !!(voiceSpeakerIds[uid] || voiceListenerIds[uid]);
    const isSpeaker = (uid === currentUser.uid) ? (voiceEnabled && voiceMyVip()) : !!voiceSpeakerIds[uid];
    const isMuted = (uid === currentUser.uid) ? (voiceMuted || !voiceLocalStream) : !!voiceRemoteMuted[uid];
    if (!inVoice) { if (badge) badge.remove(); return; }
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'voice-badge';
      el.appendChild(badge);
    }
    badge.textContent = isSpeaker ? '🎙' : '👂';
    badge.classList.toggle('muted', isSpeaker && isMuted);
  });
}

function renderVoiceRoster() {
  // voice-roster removed: participant/speaking state is already shown on the
  // online-users bar (red border + pulse). No floating chips over the video.
  const roster = document.getElementById('voice-roster');
  if (roster) roster.remove();
}
// ===================== END VOICE CALL =====================

function cleanupRoom() {
  stopTyping();
  roomListeners.forEach(unsubscribe => unsubscribe());
  roomListeners = [];
  if (currentRoomCode && currentUser) {
    remove(ref(database, `rooms/${currentRoomCode}/members/${currentUser.uid}`));
    remove(ref(database, `rooms/${currentRoomCode}/typing/${currentUser.uid}`));
    remove(ref(database, `rooms/${currentRoomCode}/seen/${currentUser.uid}`));
  }
  voiceLeave();
  roomSeenState = {};
  typingSnapshot = null;
  clearTimeout(typingExpiryTimer);
  renderTypingIndicators();
}

function leaveRoom() {
  cleanupRoom();
  closeRoomPasswordModal();
  clearMediaPlayer();
  setLightsOff(false);
  currentRoomCode = null;
  currentRoomMeta = null;
  setReplyDraft(null);
  history.replaceState({},'',location.pathname);
  showLobby();
}

const roomBrand = document.getElementById('room-brand');
// real <a href="./"> so browsers offer "open in new tab" — plain click still
// leaves the room through SPA cleanup instead of a full page load
roomBrand.onclick = event => {
  event.preventDefault();
  leaveRoom();
};
document.getElementById('delete-room-button').onclick = async () => {
  if (!currentRoomMeta || !canManageCurrentRoom()) return toast('Bạn không có quyền xoá phòng này.');
  if (!confirm(translatePhrase('Xoá phòng này? Tin nhắn và video sẽ bị xoá.'))) return;
  await remove(ref(database, `rooms/${currentRoomCode}`));
  leaveRoom();
};

const renameRoomModal = document.getElementById('rename-room-modal');

function closeRenameRoomModal() {
  renameRoomModal.classList.remove('open');
}

document.getElementById('rename-room-button').onclick = () => {
  if (!currentRoomMeta) return;
  if (!canManageCurrentRoom()) return toast('Bạn không có quyền sửa tên phòng.');
  document.getElementById('rename-room-name').value = currentRoomMeta.name || '';
  renameRoomModal.classList.add('open');
  document.getElementById('rename-room-name').focus();
};

document.getElementById('rename-room-close').onclick = closeRenameRoomModal;
document.getElementById('rename-room-cancel').onclick = closeRenameRoomModal;
renameRoomModal.onclick = event => {
  if (event.target === renameRoomModal) closeRenameRoomModal();
};

document.getElementById('rename-room-form').onsubmit = async event => {
  event.preventDefault();
  if (!currentRoomCode || !currentRoomMeta) return;
  if (!canManageCurrentRoom()) return toast('Bạn không có quyền sửa tên phòng.');
  const name = document.getElementById('rename-room-name').value.trim();
  if (!name) return toast('Vui lòng nhập tên phòng.');
  try {
    await update(ref(database, `rooms/${currentRoomCode}/meta`), { name });
    closeRenameRoomModal();
    toast('Đã đổi tên phòng');
  } catch (error) {
    console.error(error);
    toast('Không thể đổi tên phòng.');
  }
};

function canManageCurrentRoom() {
  return currentProfile?.role === 'admin' ||
    (currentProfile?.role !== 'moderator' && currentRoomMeta?.creatorUid === currentUser?.uid);
}

const roomPasswordModal = document.getElementById('room-password-modal');
const roomPasswordCurrent = document.getElementById('room-password-current');
const roomPasswordNew = document.getElementById('room-password-new');
const roomPasswordNotice = document.getElementById('room-password-notice');
const roomPasswordCurrentField = document.getElementById('room-password-current-field');
const roomPasswordNewField = document.getElementById('room-password-new-field');
const roomPasswordToggle = document.getElementById('room-password-toggle');
const roomPasswordCopy = document.getElementById('room-password-copy');
const roomPasswordChange = document.getElementById('room-password-change');
const roomPasswordSave = document.getElementById('room-password-save');
let roomPasswordTargetCode = null;

function closeRoomPasswordModal() {
  roomPasswordTargetCode = null;
  roomPasswordModal.hidden = true;
  roomPasswordModal.classList.remove('open');
  roomPasswordCurrent.value = '';
  roomPasswordCurrent.type = 'password';
  roomPasswordNew.value = '';
  roomPasswordToggle.textContent = '👁 Hiện mật khẩu';
}

async function openRoomPasswordModal() {
  if (!currentRoomCode || !currentRoomMeta || !canManageCurrentRoom()) {
    return toast('Chỉ trưởng phòng mới có thể xem mật khẩu.');
  }
  const roomCode = currentRoomCode;
  roomPasswordTargetCode = roomCode;
  roomPasswordModal.hidden = false;
  roomPasswordModal.classList.add('open');
  roomPasswordNotice.textContent = 'Đang tải thông tin mật khẩu...';
  roomPasswordCurrentField.hidden = true;
  roomPasswordNewField.hidden = true;
  roomPasswordToggle.hidden = true;
  roomPasswordCopy.hidden = true;
  roomPasswordChange.hidden = true;
  roomPasswordSave.hidden = true;
  roomPasswordCurrent.value = '';
  roomPasswordNew.value = '';
  try {
    const [passwordSnapshot,hashSnapshot] = await Promise.all([
      get(ref(database,`roomSecrets/${roomCode}/password`)),
      get(ref(database,`rooms/${roomCode}/meta/passwordHash`))
    ]);
    if (!roomPasswordModal.classList.contains('open') || currentRoomCode !== roomCode || !canManageCurrentRoom()) return;
    if (passwordSnapshot.exists() && hashSnapshot.exists()) {
      roomPasswordCurrent.value = passwordSnapshot.val();
      roomPasswordNotice.textContent = 'Mật khẩu chỉ hiển thị với trưởng phòng và admin.';
      roomPasswordCurrentField.hidden = false;
      roomPasswordToggle.hidden = false;
      roomPasswordCopy.hidden = false;
      roomPasswordChange.hidden = false;
      return;
    }
    roomPasswordNotice.textContent = hashSnapshot.exists()
      ? 'Phòng được tạo trước đây nên mật khẩu cũ không thể khôi phục. Hãy đặt mật khẩu mới.'
      : 'Phòng hiện chưa đặt mật khẩu. Bạn có thể đặt mật khẩu mới hoặc để trống để giữ phòng công khai.';
    roomPasswordNewField.hidden = false;
    roomPasswordSave.hidden = false;
  } catch (error) {
    console.error(error);
    closeRoomPasswordModal();
    toast('Không thể tải mật khẩu phòng.');
  }
}

document.getElementById('room-password-button').onclick = openRoomPasswordModal;
document.getElementById('room-password-close').onclick = closeRoomPasswordModal;
document.getElementById('room-password-cancel').onclick = closeRoomPasswordModal;
roomPasswordModal.onclick = event => {
  if (event.target === roomPasswordModal) closeRoomPasswordModal();
};
roomPasswordToggle.onclick = () => {
  const isVisible = roomPasswordCurrent.type === 'text';
  roomPasswordCurrent.type = isVisible ? 'password' : 'text';
  roomPasswordToggle.textContent = isVisible ? '👁 Hiện mật khẩu' : 'Ẩn mật khẩu';
};
roomPasswordCopy.onclick = async () => {
  try {
    await navigator.clipboard.writeText(roomPasswordCurrent.value);
    toast('Đã sao chép mật khẩu phòng.');
  } catch (error) {
    console.error(error);
    toast('Không thể sao chép mật khẩu.');
  }
};
roomPasswordChange.onclick = () => {
  roomPasswordCurrentField.hidden = true;
  roomPasswordToggle.hidden = true;
  roomPasswordCopy.hidden = true;
  roomPasswordChange.hidden = true;
  roomPasswordNewField.hidden = false;
  roomPasswordSave.hidden = false;
  roomPasswordNotice.textContent = 'Nhập mật khẩu mới. Để trống để bỏ mật khẩu phòng.';
  roomPasswordNew.focus();
};
document.getElementById('room-password-form').onsubmit = async event => {
  event.preventDefault();
  if (!roomPasswordTargetCode || currentRoomCode !== roomPasswordTargetCode || !currentRoomMeta || !canManageCurrentRoom()) {
    return toast('Chỉ trưởng phòng mới có thể đổi mật khẩu.');
  }
  const password = roomPasswordNew.value;
  if (!password && currentRoomMeta.passwordHash && !confirm(translatePhrase('Bỏ mật khẩu sẽ cho phép mọi người vào phòng mà không cần nhập mật khẩu. Tiếp tục?'))) return;
  try {
    const roomCode = roomPasswordTargetCode;
    const passwordHash = password ? await hashPassword(password) : null;
    if (roomPasswordTargetCode !== roomCode || currentRoomCode !== roomCode || !canManageCurrentRoom()) return toast('Phòng đã thay đổi, hãy thử lại.');
    await update(ref(database),{
      [`rooms/${roomCode}/meta/passwordHash`]:passwordHash,
      [`roomSecrets/${roomCode}/password`]:password || null
    });
    if (password) currentRoomMeta = { ...currentRoomMeta,passwordHash };
    else {
      currentRoomMeta = { ...currentRoomMeta };
      delete currentRoomMeta.passwordHash;
    }
    closeRoomPasswordModal();
    toast(password ? 'Đã đổi mật khẩu phòng.' : 'Đã bỏ mật khẩu phòng.');
  } catch (error) {
    console.error(error);
    toast('Không thể lưu mật khẩu phòng.');
  }
};

const profileModal = document.getElementById('profile-modal');
const profileForm = document.getElementById('profile-form');
const profileNameInput = document.getElementById('profile-display-name');
const profileBirthdayDay = document.getElementById('profile-birthday-day');
const profileBirthdayMonth = document.getElementById('profile-birthday-month');
function buildBirthdaySelects() {
  // profile modal birthday selects are declared later in the file — the first
  // applyLanguage call (line ~1236) runs before them, so skip until built
  if (!window.birthdaySelectsReady) return;
  const selectedDay = profileBirthdayDay.value;
  const selectedMonth = profileBirthdayMonth.value;
  profileBirthdayDay.replaceChildren();
  profileBirthdayMonth.replaceChildren();
  const dayPlaceholder = document.createElement('option');
  dayPlaceholder.value = '';
  dayPlaceholder.textContent = translatePhrase('Ngày');
  profileBirthdayDay.appendChild(dayPlaceholder);
  for (let day = 1;day <= 31;day++) {
    const option = document.createElement('option');
    option.value = String(day).padStart(2,'0');
    option.textContent = String(day);
    profileBirthdayDay.appendChild(option);
  }
  const monthPlaceholder = document.createElement('option');
  monthPlaceholder.value = '';
  monthPlaceholder.textContent = translatePhrase('Tháng');
  profileBirthdayMonth.appendChild(monthPlaceholder);
  const monthLabels = currentLanguage === 'en'
    ? ['January','February','March','April','May','June','July','August','September','October','November','December']
    : ['Tháng 1','Tháng 2','Tháng 3','Tháng 4','Tháng 5','Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11','Tháng 12'];
  monthLabels.forEach((label,index) => {
    const option = document.createElement('option');
    option.value = String(index + 1).padStart(2,'0');
    option.textContent = label;
    profileBirthdayMonth.appendChild(option);
  });
  profileBirthdayDay.value = selectedDay;
  profileBirthdayMonth.value = selectedMonth;
}
function initBirthdaySelects() {
  window.birthdaySelectsReady = true;
  buildBirthdaySelects();
}
initBirthdaySelects();
function syncBirthdayDayOptions() {
  const month = Number(profileBirthdayMonth.value);
  if (!month) return;
  const maxDay = new Date(2000,month,0).getDate();
  [...profileBirthdayDay.options].forEach(option => {
    if (!option.value || Number(option.value) <= maxDay) option.hidden = false;
    else option.hidden = true;
  });
  if (Number(profileBirthdayDay.value) > maxDay) profileBirthdayDay.value = '';
}
profileBirthdayMonth.addEventListener('change',syncBirthdayDayOptions);
const currentPasswordInput = document.getElementById('profile-current-password');
const newPasswordInput = document.getElementById('profile-new-password');
const confirmPasswordInput = document.getElementById('profile-confirm-password');

function openProfileModal() {
  const birthday = normalizeBirthday(currentProfile?.birthday);
  profileNameInput.value = currentProfile?.displayName || '';
  profileBirthdayDay.value = birthday ? birthday.slice(0,2) : '';
  profileBirthdayMonth.value = birthday ? birthday.slice(3,5) : '';
  currentPasswordInput.value = '';
  newPasswordInput.value = '';
  confirmPasswordInput.value = '';
  profileModal.classList.add('open');
  profileNameInput.focus();
}

function closeProfileModal() {
  profileModal.classList.remove('open');
  currentPasswordInput.value = '';
  newPasswordInput.value = '';
  confirmPasswordInput.value = '';
}

document.getElementById('profile-button-lobby').onclick = openProfileModal;
document.getElementById('profile-button-room').onclick = openProfileModal;
document.getElementById('profile-close').onclick = closeProfileModal;
document.getElementById('profile-cancel').onclick = closeProfileModal;
profileModal.onclick = event => {
  if (event.target === profileModal) closeProfileModal();
};

profileForm.onsubmit = async event => {
  event.preventDefault();
  if (!currentUser) return;
  const displayName = profileNameInput.value.trim();
  if (!displayName) {
    toast(translatePhrase('Hãy nhập tên hiển thị.'));
    profileNameInput.focus();
    return;
  }
  const day = profileBirthdayDay.value;
  const month = profileBirthdayMonth.value;
  let birthday = null;
  if (day || month) {
    if (!day || !month) {
      toast(translatePhrase('Hãy chọn đủ ngày và tháng sinh.'));
      (day ? profileBirthdayMonth : profileBirthdayDay).focus();
      return;
    }
    birthday = `${day}-${month}`;
  }
  const saveButton = profileForm.querySelector('button[type="submit"]');
  saveButton.disabled = true;
  try {
    await update(ref(database), {
      [`users/${currentUser.uid}/displayName`]:displayName,
      [`users/${currentUser.uid}/birthday`]:birthday
    });
    currentProfile = { ...currentProfile,displayName,birthday };
    updateSeasonalBackground();
    if (currentRoomCode) {
      try {
        await set(ref(database,`rooms/${currentRoomCode}/members/${currentUser.uid}/name`),displayName);
      } catch (error) {
        console.error(error);
        closeProfileModal();
        toast(translatePhrase('Đã lưu thông tin nhưng không thể cập nhật tên trong phòng.'));
        return;
      }
    }
    closeProfileModal();
    toast(translatePhrase('Đã lưu thông tin tài khoản.'));
  } catch (error) {
    console.error(error);
    toast(translatePhrase('Không thể lưu thông tin tài khoản.'));
  } finally {
    saveButton.disabled = false;
  }
};

document.getElementById('profile-change-password').onclick = async () => {
  if (!currentUser?.email) {
    toast(translatePhrase('Không thể đổi mật khẩu.'));
    return;
  }
  const currentPassword = currentPasswordInput.value;
  const newPassword = newPasswordInput.value;
  if (!currentPassword) {
    toast(translatePhrase('Hãy nhập mật khẩu hiện tại.'));
    currentPasswordInput.focus();
    return;
  }
  if (newPassword.length < 6) {
    toast(translatePhrase('Mật khẩu mới phải có ít nhất 6 ký tự.'));
    newPasswordInput.focus();
    return;
  }
  if (newPassword !== confirmPasswordInput.value) {
    toast(translatePhrase('Mật khẩu xác nhận không khớp.'));
    confirmPasswordInput.focus();
    return;
  }

  const button = document.getElementById('profile-change-password');
  button.disabled = true;
  try {
    const credential = EmailAuthProvider.credential(currentUser.email,currentPassword);
    await reauthenticateWithCredential(currentUser,credential);
    await updatePassword(currentUser,newPassword);
    currentPasswordInput.value = '';
    newPasswordInput.value = '';
    confirmPasswordInput.value = '';
    toast(translatePhrase('Đã đổi mật khẩu.'));
  } catch (error) {
    console.error(error);
    if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      toast(translatePhrase('Mật khẩu hiện tại không đúng.'));
    } else if (error.code === 'auth/requires-recent-login') {
      toast(translatePhrase('Cần đăng nhập lại để đổi mật khẩu.'));
    } else {
      toast(translatePhrase('Không thể đổi mật khẩu.'));
    }
  } finally {
    button.disabled = false;
  }
};

document.getElementById('room-logout').onclick = async () => {
  cleanupRoom();
  setLightsOff(false);
  await signOut(auth);
};

document.getElementById('copy-room').onclick = async () => {
  const url = new URL(location.href);
  url.searchParams.set('room', currentRoomCode);
  try {
    await navigator.clipboard.writeText(url.href);
    toast('Đã sao chép liên kết phòng');
  } catch (error) {
    toast(url.href);
  }
};

// keyed DOM reuse between renders: sending a message or reacting used to wipe
// and rebuild every message row (seconds of lag in long-lived rooms); now only
// changed rows are rebuilt and reactions update in place
const messageRowElements = new Map();
function renderMessages(snapshot) {
  const box = document.getElementById('messages');
  if (!box.querySelector(':scope > #chat-scroll-date')) {
    const dateBadge = document.createElement('div');
    dateBadge.id = 'chat-scroll-date';
    dateBadge.className = 'chat-scroll-date';
    dateBadge.hidden = true;
    dateBadge.appendChild(document.createElement('span'));
    const systemMessage = document.createElement('div');
    systemMessage.className = 'system-message';
    systemMessage.textContent = 'Tin nhắn được lưu trong phòng';
    box.replaceChildren(dateBadge,systemMessage);
  }
  const isInitial = !messagesInitialized;
  const orderedMessages = [];
  snapshot.forEach(child => {
    orderedMessages.push({ id:child.key,message:child.val() });
  });
  orderedMessages.sort((a,b) => {
    const aTimestamp = getMessageTimestamp(a.message,a.id);
    const bTimestamp = getMessageTimestamp(b.message,b.id);
    if (aTimestamp && bTimestamp && aTimestamp !== bTimestamp) return aTimestamp - bTimestamp;
    const pushIdAlphabet = '-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';
    const aId = String(a.id || '');
    const bId = String(b.id || '');
    for (let i = 0;i < Math.min(aId.length,bId.length);i++) {
      const difference = pushIdAlphabet.indexOf(aId[i]) - pushIdAlphabet.indexOf(bId[i]);
      if (difference) return difference;
    }
    return aId.length - bId.length;
  });
  const desired = [];
  let previousMessage = null;
  let previousDateKey = '';
  orderedMessages.forEach(({ id,message }) => {
    if (!message) return;
    const childKey = id;
    if (!isInitial && !knownMessageIds.has(childKey)) {
      if (!fullscreenChatAlwaysVisible) showFullscreenMessage(message);
      notifyNewMessage(message,childKey);
    }
    knownMessageIds.add(childKey);
    const messageTimestamp = getMessageTimestamp(message,childKey);
    const messageDate = messageTimestamp ? new Date(messageTimestamp) : null;
    const messageDateKey = messageDate && Number.isFinite(messageDate.getTime())
      ? `${messageDate.getFullYear()}-${messageDate.getMonth()}-${messageDate.getDate()}`
      : '';
    if (messageDateKey && messageDateKey !== previousDateKey) {
      const label = formatMessageDateLabel(messageDate);
      desired.push({
        key:`sep:${messageDateKey}`,
        sig:label,
        build:() => {
          const separator = document.createElement('div');
          separator.className = 'message-date-separator';
          separator.textContent = label;
          separator.dataset.sig = label;
          separator.dataset.key = label;
          return separator;
        }
      });
      previousDateKey = messageDateKey;
    }
    const grouped = messagesAreGrouped(previousMessage,message);
    const showTime = !grouped || formatChatTime(previousMessage.time) !== formatChatTime(message.time);
    const sig = JSON.stringify([message.name,message.text || '',message.time,message.color,message.vip,message.uid || '',message.replyTo || null,message.sticker || '',message.gif || '',grouped,showTime]);
    desired.push({ key:`msg:${childKey}`,sig,reactions:message.reactions,build:() => buildChatRow(childKey,message,grouped,showTime,sig) });
    previousMessage = message;
  });
  messagesInitialized = true;
  reconcileChatRows(box,desired);
  for (const item of desired) {
    if (!item.build) continue;
    const row = messageRowElements.get(item.key);
    if (row && item.reactions) renderReactionStrip(row,item.reactions);
  }
  chatDateScrollSuppressedUntil = performance.now() + 120;
  box.scrollTop = box.scrollHeight;
  renderFullscreenMiniChatMessages();
  markRoomSeen(orderedMessages);
  updateSeenIndicators();
}

// record the newest message timestamp we have rendered as "seen" (per member);
// others use these stamps to show ✓✓ seen markers under our messages
let roomSeenWriteTimer = null;
function markRoomSeen(orderedMessages) {
  if (!currentRoomCode || !currentUser) return;
  let newest = 0;
  for (const entry of orderedMessages) {
    if (entry.message?.uid === currentUser.uid) continue;
    const ts = getMessageTimestamp(entry.message,entry.id);
    if (ts > newest) newest = ts;
  }
  if (!newest) return;
  const current = roomSeenState[currentUser.uid];
  if (current && Number(current.at) >= newest) return;
  clearTimeout(roomSeenWriteTimer);
  roomSeenWriteTimer = setTimeout(() => {
    set(ref(database,`rooms/${currentRoomCode}/seen/${currentUser.uid}`),{ name:currentProfile.displayName,at:newest }).catch(() => {});
  },400);
}

// toggle ✓✓ "Đã xem" under own messages that every other online member has seen
function updateSeenIndicators() {
  const others = Object.entries(roomSeenState).filter(([uidKey]) => uidKey !== currentUser.uid);
  if (!others.length) {
    document.querySelectorAll('.message-seen-indicator').forEach(el => { el.hidden = true; });
    return;
  }
  const minAt = Math.min(...others.map(([,value]) => Number(value?.at) || 0));
  if (!minAt) {
    document.querySelectorAll('.message-seen-indicator').forEach(el => { el.hidden = true; });
    return;
  }
  const viewerNames = [...new Set(others.map(([,value]) => value?.name).filter(Boolean))];
  document.querySelectorAll('.message-seen-indicator').forEach(el => {
    const ts = Number(el.dataset.timestamp) || 0;
    el.hidden = !(ts && ts <= minAt);
    if (!el.hidden) el.textContent = `✓✓ Đã xem${viewerNames.length ? ` · ${viewerNames.join(', ')}` : ''}`;
  });
}

// keyed diff: reuse existing rows in place, move when order changes, drop stale
function reconcileChatRows(box,desired) {
  let cursor = box.children[2] || null;
  for (const item of desired) {
    let row = messageRowElements.get(item.key);
    if (row && row.dataset.sig !== item.sig) {
      if (row === cursor) cursor = row.nextElementSibling;
      row.remove();
      messageRowElements.delete(item.key);
      row = null;
    }
    if (!row) row = item.build();
    messageRowElements.set(item.key,row);
    if (row === cursor) {
      cursor = cursor.nextElementSibling;
    } else {
      box.insertBefore(row,cursor);
    }
  }
  while (cursor) {
    const next = cursor.nextElementSibling;
    const key = cursor.classList.contains('message') ? `msg:${cursor.dataset.messageId}` : cursor.dataset.key ? `sep:${cursor.dataset.key}` : null;
    if (key) messageRowElements.delete(key);
    cursor.remove();
    cursor = next;
  }
}

function getMessageTimestamp(message,messageId) {
  const createdAt = Number(message?.createdAt);
  if (Number.isFinite(createdAt) && createdAt > 0) return createdAt;
  if (typeof messageId !== 'string' || messageId.length !== 20) return 0;
  const pushIdAlphabet = '-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';
  let timestamp = 0;
  for (const character of messageId.slice(0,8)) {
    const digit = pushIdAlphabet.indexOf(character);
    if (digit < 0) return 0;
    timestamp = timestamp * 64 + digit;
  }
  return timestamp;
}

function formatChatTime(time) {
  const value = typeof time === 'string' ? time.trim() : '';
  const twelveHourTime = value.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!twelveHourTime) return value;
  const hour = Number(twelveHourTime[1]) % 12 + (twelveHourTime[3].toUpperCase() === 'PM' ? 12 : 0);
  return `${String(hour).padStart(2,'0')}:${twelveHourTime[2]}`;
}

function addMessageDateSeparator(date) {
  const separator = document.createElement('div');
  separator.className = 'message-date-separator';
  separator.textContent = formatMessageDateLabel(date);
  document.getElementById('messages').appendChild(separator);
}

function formatMessageDateLabel(date) {
  const today = new Date();
  const dateStart = new Date(date.getFullYear(),date.getMonth(),date.getDate());
  const todayStart = new Date(today.getFullYear(),today.getMonth(),today.getDate());
  const dayDifference = Math.round((todayStart - dateStart) / 86400000);
  let label;
  if (dayDifference === 0) {
    label = currentLanguage === 'en' ? 'Today' : 'Hôm nay';
  } else if (dayDifference === 1) {
    label = currentLanguage === 'en' ? 'Yesterday' : 'Hôm qua';
  } else {
    const locale = currentLanguage === 'en' ? 'en-US' : 'vi-VN';
    const weekday = new Intl.DateTimeFormat(locale,{weekday:'short'}).format(date);
    const calendarDate = new Intl.DateTimeFormat(locale,{day:'2-digit',month:'2-digit',year:'numeric'}).format(date);
    label = `${weekday} ${calendarDate}`;
  }
  return label;
}

function messagesAreGrouped(previous,message) {
  if (!previous) return false;
  const sameSender = previous.uid && message.uid
    ? previous.uid === message.uid
    : !previous.uid && !message.uid && previous.name === message.name;
  if (!sameSender) return false;

  const previousTime = Number(previous.createdAt);
  const messageTime = Number(message.createdAt);
  if (previousTime > 0 && messageTime > 0) {
    const elapsed = messageTime - previousTime;
    return elapsed >= 0 && elapsed <= 5 * 60 * 1000;
  }
  return formatChatTime(previous.time) === formatChatTime(message.time);
}

function notifyNewMessage(message,messageId) {
  const isOwnMessage = message.uid
    ? message.uid === currentUser.uid
    : message.name === currentProfile.displayName;
  if (
    !chatNotificationsEnabled ||
    !document.hidden ||
    typeof Notification === 'undefined' ||
    Notification.permission !== 'granted' ||
    isOwnMessage
  ) return;
  try {
    const notificationTitle = currentLanguage === 'en'
      ? `${message.name || 'Viewer'} sent a message`
      : `${message.name || 'Người xem'} nhắn tin`;
    const notification = new Notification(notificationTitle, {
      body: convertChatEmoticons(message.text || '').slice(0,160),
      tag: `chat-${currentRoomCode}-${messageId}`
    });
    notification.onclick = () => {
      window.focus();
      notification.close();
    };
  } catch (error) {
    console.error(error);
  }
}

function scheduleFullscreenMessageRemoval(card) {
  clearTimeout(card.hideTimer);
  clearTimeout(card.removeTimer);
  if (card.classList.contains('reply-selected')) return;
  card.hideTimer = setTimeout(() => card.classList.add('hiding'),2700);
  card.removeTimer = setTimeout(() => card.remove(),3000);
}

function showFullscreenMessage(message) {
  if (!isVideoFullscreen() || fullscreenChatAlwaysVisible) return;
  const container = document.getElementById('fullscreen-messages');
  const cards = container.querySelectorAll('.fullscreen-message');
  const previousCard = cards[cards.length - 1];
  const sameSender = previousCard && (
    message.uid && previousCard.dataset.senderUid
      ? message.uid === previousCard.dataset.senderUid
      : !message.uid && !previousCard.dataset.senderUid && (message.name || '') === previousCard.dataset.senderName
  );
  if (sameSender) {
    const textContainer = previousCard.querySelector('.fullscreen-message-text');
    if (textContainer) {
      const line = document.createElement('div');
      line.className = 'fullscreen-message-line';
      if (message.sticker) {
        const sticker = resolveStickerId(message.sticker);
        if (sticker) {
          line.replaceWith(makeStickerImage(sticker, 'chat-sticker-message', false));
          scheduleFullscreenMessageRemoval(previousCard);
          return;
        }
      }
      line.textContent = convertChatEmoticons(message.text || '');
      textContainer.appendChild(line);
      scheduleFullscreenMessageRemoval(previousCard);
      return;
    }
  }

  const card = document.createElement('div');
  card.className = 'fullscreen-message';
  card.dataset.senderUid = message.uid || '';
  card.dataset.senderName = message.name || '';
  if (message.uid === currentUser.uid) card.classList.add('own');
  const name = document.createElement('div');
  name.className = 'fullscreen-message-name';
  name.textContent = message.name || 'Người xem';
  const text = document.createElement('div');
  text.className = 'fullscreen-message-text';
  const line = document.createElement('div');
  line.className = 'fullscreen-message-line';
  const sticker = resolveStickerId(message.sticker);
  if (sticker) {
    text.appendChild(makeStickerImage(sticker, 'chat-sticker-message', false));
  } else {
    line.textContent = convertChatEmoticons(message.text || '');
    text.appendChild(line);
  }
  const replyButton = document.createElement('button');
  replyButton.type = 'button';
  replyButton.className = 'fullscreen-message-reply';
  replyButton.title = 'Trả lời tin nhắn';
  replyButton.setAttribute('aria-label','Trả lời tin nhắn');
  replyButton.textContent = '↩';
  replyButton.onclick = event => {
    event.stopPropagation();
    openFullscreenReply(card);
  };
  card.addEventListener('pointerenter',() => {
    clearTimeout(card.hideTimer);
    clearTimeout(card.removeTimer);
    card.classList.remove('hiding');
  });
  card.addEventListener('pointerleave',() => scheduleFullscreenMessageRemoval(card));
  card.append(replyButton,name,text);
  container.insertBefore(card,fullscreenMiniChat);
  restoreFullscreenMessagesPosition();
  while (container.querySelectorAll('.fullscreen-message').length > 4) {
    container.querySelector('.fullscreen-message')?.remove();
  }
  scheduleFullscreenMessageRemoval(card);
}

function buildChatRow(messageId,message,grouped,showTime,sig) {
  const { name,text,time,color,reactions = {},vip = false,uid = '',replyTo = null,sticker:stickerId = '',gif:gifUrl = '' } = message;
  const row = document.createElement('div');
  row.className = 'message';
  row.dataset.messageId = messageId;
  row.dataset.senderName = name || 'Người xem';
  row.dataset.senderText = text || '';
  row.dataset.senderUid = uid || '';
  row.dataset.senderSticker = stickerId || '';
  row.dataset.sig = sig;
  if (grouped) {
    row.classList.add('grouped-message');
    if (showTime) row.classList.add('grouped-message-with-time');
  }
  if (uid && uid === currentUser.uid) row.classList.add('own-message');
  const safeName = escapeHtml(name || 'Người xem');
  const safeText = escapeHtml(convertChatEmoticons(text || ''));
  const sticker = resolveStickerId(stickerId);
  const contentText = sticker
    ? makeStickerImage(sticker, 'chat-sticker-message', false).outerHTML
    : gifUrl
      ? `<img class="chat-gif-message" src="${escapeHtml(gifUrl)}" alt="GIF" loading="lazy">`
      : safeText;
  const allowedEmojis = sticker ? [] : (currentProfile.vip ? allReactionEmojis : basicReactionEmojis);
  let hasVisibleReaction = false;
  allowedEmojis.forEach(emoji => {
    const count = reactions?.[emoji] ? Object.keys(reactions[emoji]).length : 0;
    if (count > 0) hasVisibleReaction = true;
  });
  const reactionButtons = allowedEmojis.map(emoji =>
    `<button class="message-reaction" data-message="${messageId}" data-emoji="${emoji}" data-active="false" data-visible="false">${emoji}</button>`
  ).join('');
  const pickerButtons = allowedEmojis.map(emoji =>
    `<button class="message-reaction" data-message="${messageId}" data-emoji="${emoji}" data-active="false" data-visible="false">${emoji}</button>`
  ).join('');
  const vipBadge = vip ? '<span class="vip-badge" title="VIP">★</span>' : '';
  const quoteAuthorIsSame = replyTo && (
    (replyTo.uid && uid && replyTo.uid === uid) ||
    (!replyTo.uid && replyTo.name === name)
  );
  const replyToSticker = replyTo ? resolveStickerId(replyTo.sticker) : null;
  const quote = replyTo
    ? `<div class="message-quote">${quoteAuthorIsSame ? '' : `<span class="message-quote-name">${escapeHtml(replyTo.name || 'Người xem')}</span>`}<div>${replyToSticker ? `<img class="message-quote-sticker" src="${escapeHtml(replyToSticker.src)}" alt="Sticker">` : escapeHtml(convertChatEmoticons(replyTo.text || ''))}</div></div>`
    : '';
  const timeMarkup = showTime ? `<span class="message-time">${escapeHtml(formatChatTime(time))}</span>` : '';
  const messageTs = getMessageTimestamp(message,messageId);
  const seenIndicator = uid && uid === currentUser.uid
    ? `<div class="message-seen-indicator" data-timestamp="${messageTs}" hidden></div>`
    : '';
  row.innerHTML = `<div class="avatar-wrap"><div class="avatar" style="background:${color || hashColor(name)}">${escapeHtml((name || 'N').trim()[0].toUpperCase())}</div>${vipBadge}</div><div class="message-content"><div class="message-reaction-picker">${pickerButtons}</div><div class="message-head"><span class="message-name">${safeName}${vip?' <span class="vip-text">VIP</span>':''}</span>${timeMarkup}</div>${quote}<div class="message-content-row"><div class="message-text${sticker?' has-sticker':''}">${contentText}</div><div class="message-actions">${sticker?'':`<button class="message-action-button message-like-button" type="button" aria-label="Chọn cảm xúc" aria-expanded="false">👍</button>`}<button class="message-action-button message-reply-button" type="button" title="Trả lời tin nhắn" aria-label="Trả lời tin nhắn">❞</button></div></div><div class="message-reactions${hasVisibleReaction?' has-visible-reaction':''}">${reactionButtons}</div>${seenIndicator}</div>`;
  renderReactionStrip(row,reactions);
  const likeButton = row.querySelector('.message-like-button');
  let pickerCloseTimer = null;
  const setPickerOpen = isOpen => {
    if (!likeButton) return;
    clearTimeout(pickerCloseTimer);
    if (isOpen) {
      messagesContainer.querySelectorAll('.message.reaction-picker-open').forEach(openMessage => {
        openMessage.classList.remove('reaction-picker-open');
        openMessage.querySelector('.message-like-button')?.setAttribute('aria-expanded','false');
      });
    }
    row.classList.toggle('reaction-picker-open',isOpen);
    likeButton.setAttribute('aria-expanded',String(isOpen));
  };
  const schedulePickerClose = () => {
    clearTimeout(pickerCloseTimer);
    pickerCloseTimer = setTimeout(() => setPickerOpen(false),180);
  };
  likeButton?.addEventListener('pointerenter',event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') setPickerOpen(true);
  });
  likeButton?.addEventListener('pointerleave',event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') schedulePickerClose();
  });
  const reactionPicker = row.querySelector('.message-reaction-picker');
  reactionPicker?.addEventListener('pointerenter',event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') clearTimeout(pickerCloseTimer);
  });
  reactionPicker?.addEventListener('pointerleave',event => {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') schedulePickerClose();
  });
  if (likeButton) likeButton.onclick = event => {
    event.stopPropagation();
    setPickerOpen(true);
  };
  row.querySelectorAll('.message-reaction').forEach(button => {
    button.addEventListener('click',() => {
      setPickerOpen(false);
    });
  });
  // clicking a picker emoji reacts directly
  reactionPicker?.querySelectorAll('.message-reaction').forEach(button => {
    button.addEventListener('click',() => {
      reactToMessage(button.dataset.message,button.dataset.emoji);
      setPickerOpen(false);
    });
  });
  row.querySelector('.message-reply-button')?.addEventListener('click',event => {
    event.stopPropagation();
    setPickerOpen(false);
    setReplyDraft({ messageId,name,text,uid,sticker:stickerId });
  });
  if (sticker) row.querySelector('.chat-sticker-message')?.addEventListener('click',event => {
    event.stopPropagation(); // keep the outside-click handler from closing the picker
    openStickerPickerAt(stickerId);
  });
  return row;
}

// update reaction counts/active state in place — no row rebuild on react
function renderReactionStrip(row,reactions = {}) {
  row.querySelectorAll('.message-reaction').forEach(button => {
    const emojiReactions = reactions?.[button.dataset.emoji] || {};
    const count = Object.keys(emojiReactions).length;
    const active = !!emojiReactions[currentUser.uid];
    const reactors = Object.entries(emojiReactions).map(([reactorId,reactorName]) =>
      typeof reactorName === 'string' ? reactorName : roomMemberNames[reactorId] || 'Người xem (tên chưa lưu)'
    );
    button.title = reactors.length ? [...new Set(reactors)].join(', ') : `React ${button.dataset.emoji}`;
    button.dataset.active = String(active);
    button.dataset.visible = String(count > 0);
    button.textContent = count ? `${button.dataset.emoji} ${count}` : button.dataset.emoji;
    button.onclick = () => reactToMessage(button.dataset.message,button.dataset.emoji);
  });
  const strip = row.querySelector('.message-reactions');
  if (strip) {
    const hasVisibleReaction = [...strip.querySelectorAll('.message-reaction')].some(button => button.dataset.visible === 'true');
    strip.classList.toggle('has-visible-reaction',hasVisibleReaction);
  }
}

const messagesContainer = document.getElementById('messages');
const chatDateIndicatorTimers = new WeakMap();
let chatDateScrollSuppressedUntil = 0;
messagesContainer.addEventListener('scroll',() => showChatDateIndicator(messagesContainer,chatDateScrollSuppressedUntil),{passive:true});

function showChatDateIndicator(container,suppressedUntil = 0) {
  if (performance.now() < suppressedUntil) return;
  const badge = container.querySelector('.chat-scroll-date');
  const separators = container.querySelectorAll('.message-date-separator');
  if (!badge || !separators.length) return;

  const boxTop = container.getBoundingClientRect().top;
  let activeSeparator = separators[0];
  for (const separator of separators) {
    if (separator.getBoundingClientRect().top > boxTop + 40) break;
    activeSeparator = separator;
  }
  badge.querySelector('span').textContent = activeSeparator.textContent;
  badge.hidden = false;
  requestAnimationFrame(() => {
    if (badge.isConnected) badge.classList.add('visible');
  });

  clearTimeout(chatDateIndicatorTimers.get(container));
  const hideTimer = setTimeout(() => {
    badge.classList.remove('visible');
    setTimeout(() => {
      if (!badge.classList.contains('visible')) badge.hidden = true;
    },180);
  },3000);
  chatDateIndicatorTimers.set(container,hideTimer);
}

messagesContainer.addEventListener('pointerdown',event => {
  const message = event.target.closest('.message');
  if (message && event.pointerType !== 'mouse') message.classList.add('message-actions-visible');
});
document.addEventListener('click',event => {
  if (event.target.closest('.message-like-button,.message-reaction')) return;
  messagesContainer.querySelectorAll('.message.reaction-picker-open').forEach(message => {
    message.classList.remove('reaction-picker-open');
    message.querySelector('.message-like-button')?.setAttribute('aria-expanded','false');
  });
  if (!event.target.closest('.message')) {
    messagesContainer.querySelectorAll('.message.message-actions-visible').forEach(message => {
      message.classList.remove('message-actions-visible');
    });
  }
});

async function reactToMessage(messageId,emoji) {
  if (!currentRoomCode || !currentUser) return;
  const reactionRef = ref(database, `rooms/${currentRoomCode}/messages/${messageId}/reactions/${emoji}/${currentUser.uid}`);
  const button = document.querySelector(`.message-reaction[data-message="${CSS.escape(messageId)}"][data-emoji="${CSS.escape(emoji)}"]`);
  const isActive = button?.dataset.active === 'true';
  if (isActive) {
    button.dataset.active = 'false';
    button.title = 'Đang bỏ...';
    remove(reactionRef).catch(error => {
      button.dataset.active = 'true';
      console.error(error);
    });
  } else {
    button?.setAttribute('data-active','true');
    button.title = 'Đang thêm...';
    set(reactionRef,currentProfile.displayName || 'Người xem').catch(error => {
      button.dataset.active = 'false';
      console.error(error);
    });
  }
  void requestId;
}

function setReplyDraft(message,focusInput = true) {
  replyDraft = message;
  const preview = document.getElementById('reply-preview');
  preview.hidden = !message;
  fullscreenMiniChatReplyPreview.hidden = !message;
  if (!message) {
    document.querySelectorAll('.fullscreen-message.reply-selected').forEach(card => {
      card.querySelector('.fullscreen-inline-reply')?.remove();
      card.classList.remove('reply-selected');
      scheduleFullscreenMessageRemoval(card);
    });
  }
  if (message) {
    const replySticker = resolveStickerId(message.sticker);
    document.getElementById('reply-preview-name').textContent = message.name || 'Người xem';
    document.getElementById('reply-preview-text').textContent = replySticker ? '(Sticker)' : convertChatEmoticons(message.text || '');
    document.getElementById('fullscreen-mini-chat-reply-name').textContent = `${translatePhrase('Trả lời')} ${message.name || 'Người xem'}`;
    document.getElementById('fullscreen-mini-chat-reply-text').textContent = replySticker ? '(Sticker)' : convertChatEmoticons(message.text || '');
    if (focusInput) document.getElementById('chat-input').focus();
  }
}

function openFullscreenReply(card) {
  const existingInput = card.querySelector('.fullscreen-inline-reply-input');
  if (existingInput) {
    existingInput.focus();
    return;
  }
  document.querySelectorAll('.fullscreen-message.reply-selected').forEach(selected => {
    if (selected === card) return;
    selected.querySelector('.fullscreen-inline-reply')?.remove();
    selected.classList.remove('reply-selected');
    scheduleFullscreenMessageRemoval(selected);
  });
  replyDraft = null;
  document.getElementById('reply-preview').hidden = true;
  fullscreenMiniChatReplyPreview.hidden = true;
  clearTimeout(card.hideTimer);
  clearTimeout(card.removeTimer);
  card.classList.remove('hiding');
  card.classList.add('reply-selected');
  const composer = document.createElement('div');
  composer.className = 'fullscreen-inline-reply';
  const input = document.createElement('input');
  input.className = 'fullscreen-inline-reply-input';
  input.maxLength = 300;
  input.placeholder = 'Nhắn tin...';
  input.autocomplete = 'off';
  const closeButton = document.createElement('button');
  closeButton.type = 'button';
  closeButton.className = 'fullscreen-inline-reply-close';
  closeButton.title = 'Huỷ trả lời';
  closeButton.setAttribute('aria-label','Huỷ trả lời');
  closeButton.textContent = '✕';
  closeButton.onclick = () => {
    composer.remove();
    card.classList.remove('reply-selected');
    scheduleFullscreenMessageRemoval(card);
  };
  const sendButton = document.createElement('button');
  sendButton.type = 'button';
  sendButton.className = 'fullscreen-inline-reply-send';
  sendButton.title = 'Gửi';
  sendButton.setAttribute('aria-label','Gửi');
  sendButton.textContent = '➤';
  sendButton.onclick = () => sendChat(input);
  input.addEventListener('keydown',event => {
    if (event.key === 'Enter') sendChat(input);
  });
  composer.append(input,closeButton,sendButton);
  card.appendChild(composer);
  input.focus();
}

document.getElementById('reply-preview-close').onclick = () => setReplyDraft(null);

function convertChatEmoticons(text) {
  return text
    .replace(/:'-?\(/g,'😢')
    .replace(/(?:x|X)[dD]|:-D|:D|=D/g,'😄')
    .replace(/;-\)|;\)|;-\]|;\]/g,'😉')
    .replace(/:-[pP]|:[pP]|=[pP]/g,'😛')
    .replace(/:-[oO]|:[oO]/g,'😮')
    .replace(/:-\)|:\)|:-\]|:\]|=\)|=\]/g,'🙂')
    .replace(/:-\(|:\(|:-\[|:\[|=\(/g,'🙁')
    .replace(/<3/g,'❤️');
}

async function sendChat(input = document.getElementById('chat-input')) {
  const text = convertChatEmoticons(input.value.trim());
  if (!text || !currentRoomCode) return;
  stopTyping(false);
  const now = new Date().toLocaleTimeString(currentLanguage === 'en' ? 'en-US' : 'vi-VN',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const messageRef = push(ref(database, `rooms/${currentRoomCode}/messages`));
  const sentReplyDraft = replyDraft;
  const message = { name:currentProfile.displayName,text,time:now,color:hashColor(currentProfile.displayName),createdAt:serverTimestamp(),uid:currentUser.uid,vip:!!currentProfile.vip };
  if (sentReplyDraft) message.replyTo = { messageId:sentReplyDraft.messageId,name:sentReplyDraft.name,text:sentReplyDraft.text,uid:sentReplyDraft.uid };
  input.value = '';
  setReplyDraft(null);
  try {
    await set(messageRef,message);
    removeTypingIndicatorRemote();
  } catch (error) {
    console.error(error);
    removeTypingIndicatorRemote();
    if (!input.value) input.value = text;
    toast('Không gửi được tin nhắn.');
  }
}

async function sendSticker(sticker) {
  if (!sticker || !currentRoomCode) return;
  stopTyping(false);
  const now = new Date().toLocaleTimeString(currentLanguage === 'en' ? 'en-US' : 'vi-VN',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const messageRef = push(ref(database, `rooms/${currentRoomCode}/messages`));
  const message = {
    name:currentProfile.displayName,
    text:'',
    sticker:sticker.id,
    time:now,
    color:hashColor(currentProfile.displayName),
    createdAt:serverTimestamp(),
    uid:currentUser.uid,
    vip:!!currentProfile.vip
  };
  chatEmojiPicker.hidden = true;
  try {
    await set(messageRef,message);
    removeTypingIndicatorRemote();
  } catch (error) {
    console.error(error);
    removeTypingIndicatorRemote();
    toast('Không gửi được sticker.');
  }
}

async function sendGif(gif) {
  if (!gif?.images?.fixed_width?.url || !currentRoomCode) return;
  stopTyping(false);
  const now = new Date().toLocaleTimeString(currentLanguage === 'en' ? 'en-US' : 'vi-VN',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const messageRef = push(ref(database, `rooms/${currentRoomCode}/messages`));
  const message = {
    name:currentProfile.displayName,
    text:'',
    gif:gif.images.fixed_width.url,
    time:now,
    color:hashColor(currentProfile.displayName),
    createdAt:serverTimestamp(),
    uid:currentUser.uid,
    vip:!!currentProfile.vip
  };
  chatEmojiPicker.hidden = true;
  try {
    await set(messageRef,message);
    removeTypingIndicatorRemote();
  } catch (error) {
    console.error(error);
    removeTypingIndicatorRemote();
    toast('Không gửi được GIF.');
  }
}

document.getElementById('send-btn').onclick = () => sendChat();
const chatInput = document.getElementById('chat-input');
chatInput.addEventListener('input',() => markTyping(chatInput.value));
chatInput.addEventListener('blur',() => stopTyping());
chatInput.addEventListener('pointerdown',() => {
  chatEmojiPicker.hidden = true;
});

// sticker suggestion bar: typing text shows matching stickers above the
// toolbar; picking one sends it, clearing/continuing typing hides the bar
const chatStickerSuggest = document.createElement('div');
chatStickerSuggest.id = 'chat-sticker-suggest';
chatStickerSuggest.hidden = true;
const chatBox = chatInput.closest('.chat-box');
chatBox.insertBefore(chatStickerSuggest,chatBox.querySelector('.chat-tools'));
let stickerSuggestItems = [];
let stickerSuggestDismissed = false;
function updateStickerSuggestions() {
  const raw = chatInput.value.trim();
  const query = raw.toLowerCase();
  // "cảm ơn" (one phrase) still suggests; once a second space appears the user
  // is writing a full sentence ("cảm ơn nhé") → hide the bar
  const multiWord = (raw.match(/\s/g) || []).length >= 2;
  if (!query || query.length < 2 || multiWord || stickerSuggestDismissed || !currentProfile.vip) {
    chatStickerSuggest.hidden = true;
    chatStickerSuggest.replaceChildren();
    stickerSuggestItems = [];
    return;
  }
  // suggestions search ALL packs — 1) filename match, 2) per-sticker tag match.
  // Strict matching: the typed word must EQUAL a tag (or be its prefix while
  // still typing, e.g. "cảm" matches "cảm ơn") — no fuzzy substring both ways,
  // so "anh yêu" won't match stickers tagged "yêu"
  const myStickers = chatStickers;
  const nameMatches = myStickers.filter(item => item.id.toLowerCase() === query || (item.label || '').toLowerCase() === query);
  const tagMatches = myStickers.filter(item => (chatStickerTags[item.id] || []).some(tag => tag === query || tag.startsWith(query)));
  const seen = new Set();
  const finalList = [...nameMatches,...tagMatches].filter(item => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  }).slice(0,12);
  if (!finalList.length) {
    chatStickerSuggest.hidden = true;
    chatStickerSuggest.replaceChildren();
    stickerSuggestItems = [];
    return;
  }
  stickerSuggestItems = finalList;
  chatStickerSuggest.replaceChildren(...finalList.map(sticker => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'chat-sticker';
    cell.appendChild(makeStickerImage(sticker,'chat-sticker-item-img',false));
    cell.onclick = () => {
      hideStickerSuggestions();
      chatInput.value = '';
      sendSticker(sticker);
    };
    return cell;
  }));
  chatStickerSuggest.hidden = false;
}
// hover a suggested sticker → big preview above the bar
chatStickerSuggest.addEventListener('mouseover',event => {
  const cell = event.target.closest('.chat-sticker');
  if (!cell) return;
  const index = [...chatStickerSuggest.children].indexOf(cell);
  const sticker = stickerSuggestItems[index];
  if (sticker) showStickerPreview(sticker,cell);
});
chatStickerSuggest.addEventListener('mouseout',event => {
  if (event.target.closest('.chat-sticker')) hideStickerPreview();
});
chatStickerSuggest.addEventListener('mouseleave',hideStickerPreview);
chatStickerSuggest.addEventListener('scroll',hideStickerPreview,true);
function hideStickerSuggestions() {
  stickerSuggestDismissed = true;
  chatStickerSuggest.hidden = true;
  chatStickerSuggest.replaceChildren();
  stickerSuggestItems = [];
}
chatInput.addEventListener('input',() => {
  if (!chatInput.value.trim()) stickerSuggestDismissed = false; // re-arm on empty
  updateStickerSuggestions();
});
// wheel scrolls the suggestion bar horizontally
chatStickerSuggest.addEventListener('wheel',event => {
  if (!chatStickerSuggest.hidden) {
    event.preventDefault();
    chatStickerSuggest.scrollLeft += event.deltaY;
  }
},{passive:false});
chatInput.addEventListener('keydown',event => {
  if (event.key === 'Enter') sendChat();
});
const chatEmojiPicker = document.getElementById('chat-emoji-picker');
const chatEmojiButton = document.getElementById('chat-emoji-button');
chatInput.addEventListener('mousedown',event => {
  chatEmojiPicker.hidden = true;
});
const chatEmojiGrid = document.getElementById('chat-emoji-grid');
const chatEmojiGroupTabs = document.getElementById('chat-emoji-group-tabs');
// hover the emoji group strip and roll the wheel → strip scrolls horizontally
chatEmojiGroupTabs.addEventListener('wheel',event => {
  if (!event.deltaY) return;
  event.preventDefault();
  chatEmojiGroupTabs.scrollLeft += event.deltaY;
},{ passive:false });
const chatEmojiPrev = document.getElementById('chat-emoji-prev');
const chatEmojiNext = document.getElementById('chat-emoji-next');
const chatEmojiGroupNavigation = document.getElementById('chat-emoji-group-navigation');
let activeEmojiGroupIndex = 0;
const chatPickerFooter = document.getElementById('chat-picker-footer');
const chatStickerGrid = document.getElementById('chat-sticker-grid');
const chatStickerPanel = document.getElementById('chat-sticker-panel');
const chatStickerGroupTabs = document.getElementById('chat-sticker-group-tabs');
// hover the pack strip and roll the wheel → strip scrolls horizontally
chatStickerGroupTabs.addEventListener('wheel',event => {
  if (!event.deltaY) return;
  event.preventDefault();
  chatStickerGroupTabs.scrollLeft += event.deltaY;
},{ passive:false });
const chatStickerPrev = document.getElementById('chat-sticker-prev');
const chatStickerNext = document.getElementById('chat-sticker-next');
const chatStickerGroupNavigation = document.getElementById('chat-sticker-group-navigation');
const chatRecentEmoji = document.getElementById('chat-recent-emoji');
let chatRecentSticker = document.getElementById('chat-recent-sticker');
let recentChatEmojis = [];
let recentChatStickers = [];
const chatGifPanel = document.getElementById('chat-gif-panel');
const chatGifSearch = document.getElementById('chat-gif-search');
const chatGifGrid = document.getElementById('chat-gif-grid');
let giphySearchTimer = null;
let giphyRequestId = 0;
let giphyConfigUnsubscribe = null;
const chatEmojiGroups = [
  { id:'face',label:'Cảm xúc',icon:'😀',predicate: emoji => emoji.codePointAt(0) >= 0x1F600 && emoji.codePointAt(0) <= 0x1F64F },
  { id:'people',label:'Người & cơ thể',icon:'👋',predicate: emoji => (emoji.codePointAt(0) >= 0x1F466 && emoji.codePointAt(0) <= 0x1F4A9) || (emoji.codePointAt(0) >= 0x1FAF0 && emoji.codePointAt(0) <= 0x1FAFF) },
  { id:'animals',label:'Động vật',icon:'🐶',predicate: emoji => /[\u{1F400}-\u{1F43F}\u{1F980}-\u{1F9A0}]/u.test(emoji) },
  { id:'food',label:'Thực phẩm',icon:'🍕',predicate: emoji => /[\u{1F32D}-\u{1F37F}\u{1F9C0}-\u{1F9CA}]/u.test(emoji) },
  { id:'travel',label:'Du lịch & đồ vật',icon:'✈',predicate: emoji => /[\u{1F300}-\u{1F32C}\u{1F680}-\u{1F6FF}]/u.test(emoji) },
  { id:'activity',label:'Hoạt động',icon:'⚽',predicate: emoji => /[\u{1F3A0}-\u{1F3FF}\u{1F94A}-\u{1FA80}]/u.test(emoji) },
  { id:'symbols',label:'Ký hiệu & cờ',icon:'❤️',predicate: emoji => /[\u{1F000}-\u{1F02F}\u{1F100}-\u{1F1FF}\u{1F300}-\u{1F5FF}\u{2600}-\u{27BF}]/u.test(emoji) }
];
function insertChatEmoji(value) {
  const start = chatInput.selectionStart ?? chatInput.value.length;
  const end = chatInput.selectionEnd ?? start;
  chatInput.value = (chatInput.value.slice(0,start) + value + chatInput.value.slice(end)).slice(0,300);
  const cursor = Math.min(start + value.length,300);
  chatInput.focus();
  chatInput.setSelectionRange(cursor,cursor);
  chatEmojiPicker.hidden = true;
  rememberChatEmoji(value);
}
function renderChatPickerItems(values,grid,className) {
  values.forEach(value => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    if (typeof value === 'string') {
      button.textContent = value;
      button.title = value;
      button.onclick = () => insertChatEmoji(value);
    } else {
      button.dataset.stickerId = value.id;
      button.appendChild(makeStickerImage(value, 'chat-sticker-item-img', false));
      button.onclick = () => {
        hideStickerPreview();
        rememberChatSticker(value);
        sendSticker(value);
      };
    }
    grid.appendChild(button);
  });
}

// hover preview: enlarged (still-animated) sticker floating above the picker
const stickerPreviewEl = document.getElementById('sticker-preview');
let stickerPreviewSticker = null;
function showStickerPreview(sticker, anchor) {
  if (stickerPreviewSticker !== sticker) {
    stickerPreviewEl.replaceChildren(makeStickerImage(sticker, 'chat-sticker-message', false));
    stickerPreviewSticker = sticker;
  }
  const rect = anchor.getBoundingClientRect();
  stickerPreviewEl.style.display = 'flex';
  // place above and centered on the hovered cell, clamped to the viewport
  const left = Math.max(8, Math.min(rect.left + rect.width / 2 - 70, window.innerWidth - 148));
  const top = Math.max(8, rect.top - 148);
  stickerPreviewEl.style.left = left + 'px';
  stickerPreviewEl.style.top = top + 'px';
}
function hideStickerPreview() {
  stickerPreviewEl.style.display = 'none';
  stickerPreviewSticker = null;
}
chatEmojiPicker.addEventListener('mouseover', event => {
  const button = event.target.closest('.chat-sticker');
  if (!button || !button.dataset.stickerId) return;
  const sticker = resolveStickerId(button.dataset.stickerId);
  if (sticker) showStickerPreview(sticker, button);
});
chatEmojiPicker.addEventListener('mouseout', event => {
  if (event.target.closest('.chat-sticker')) hideStickerPreview();
});
chatEmojiPicker.addEventListener('mouseleave', hideStickerPreview);
chatEmojiPicker.addEventListener('scroll', hideStickerPreview, true);
function rememberChatEmoji(value) {
  recentChatEmojis = [value,...recentChatEmojis.filter(item => item !== value)].slice(0,10);
  renderRecentChatEmoji();
  saveChatRecentItems();
}
function rememberChatSticker(value) {
  recentChatStickers = [value.id,...recentChatStickers.filter(id => id !== value.id)].slice(0,10);
  renderRecentChatSticker();
  saveChatRecentItems();
}
function saveChatRecentItems() {
  if (!currentUser) return;
  set(ref(database,`users/${currentUser.uid}/settings/recentChatEmojis`),recentChatEmojis).catch(error => console.error(error));
  set(ref(database,`users/${currentUser.uid}/settings/recentChatStickers`),recentChatStickers).catch(error => console.error(error));
}
function renderRecentChatEmoji() {
  chatRecentEmoji.replaceChildren();
  if (!recentChatEmojis.length) {
    const label = document.createElement('span');
    label.className = 'chat-picker-empty-recent';
    label.textContent = 'Chưa dùng';
    chatRecentEmoji.appendChild(label);
  }
  recentChatEmojis.forEach(value => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-emoji';
    button.textContent = value;
    button.title = value;
    button.onclick = () => insertChatEmoji(value);
    chatRecentEmoji.appendChild(button);
  });
}
function renderRecentChatSticker() {
  chatRecentSticker.replaceChildren();
  if (!recentChatStickers.length) {
    const label = document.createElement('span');
    label.className = 'chat-picker-empty-recent';
    label.textContent = 'Chưa dùng';
    chatRecentSticker.appendChild(label);
  }
  recentChatStickers.forEach(id => {
    const sticker = resolveStickerId(id);
    if (!sticker) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chat-sticker';
    button.dataset.stickerId = sticker.id;
    button.appendChild(makeStickerImage(sticker, 'chat-sticker-item-img', false));
    button.onclick = () => sendSticker(sticker);
    chatRecentSticker.appendChild(button);
  });
}
renderRecentChatEmoji();
renderRecentChatSticker();
function renderEmojiGroups() {
  chatEmojiGrid.querySelectorAll('.chat-emoji,.chat-emoji-section-title').forEach(item => item.remove());
  const emojisByGroup = new Map(chatEmojiGroups.map(group => [group.id,[]]));
  chatEmojis.forEach(value => {
    const group = chatEmojiGroups.find(candidate => candidate.predicate(value)) || chatEmojiGroups[chatEmojiGroups.length - 1];
    if (group) emojisByGroup.get(group.id).push(value);
  });
  chatEmojiGroups.forEach(group => {
    const title = document.createElement('div');
    title.className = 'chat-emoji-section-title';
    title.dataset.emojiGroup = group.id;
    title.textContent = group.label;
    chatEmojiGrid.appendChild(title);
    emojisByGroup.get(group.id).forEach(value => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'chat-emoji';
      item.textContent = value;
      item.title = value;
      item.onclick = () => insertChatEmoji(value);
      chatEmojiGrid.appendChild(item);
    });
  });
}

chatEmojiGrid.addEventListener('scroll',() => {
  const gridTop = chatEmojiGrid.getBoundingClientRect().top;
  const titles = [...chatEmojiGrid.querySelectorAll('.chat-emoji-section-title')];
  const visibleBottom = chatEmojiGrid.getBoundingClientRect().bottom;
  if (chatEmojiGrid.scrollTop + chatEmojiGrid.clientHeight >= chatEmojiGrid.scrollHeight - 2) {
    const last = titles[titles.length - 1];
    const group = chatEmojiGroups.find(item => item.id === last?.dataset.emojiGroup);
    if (group) {
      chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab').forEach(tab => tab.classList.toggle('active',tab.title === group.label));
      chatPickerFooter.textContent = group.label;
      activeEmojiGroupIndex = chatEmojiGroups.indexOf(group);
      chatEmojiPrev.disabled = activeEmojiGroupIndex <= 0;
      chatEmojiNext.disabled = activeEmojiGroupIndex >= chatEmojiGroups.length - 1;
    }
    return;
  }
  let active = titles[0];
  titles.forEach(title => {
    if (title.getBoundingClientRect().top <= gridTop + 28 && title.getBoundingClientRect().bottom <= visibleBottom) active = title;
  });
  if (!active) return;
  const group = chatEmojiGroups.find(item => item.id === active.dataset.emojiGroup);
  if (!group) return;
  activeEmojiGroupIndex = chatEmojiGroups.indexOf(group);
  chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab').forEach(tab => {
    tab.classList.toggle('active',tab.title === group.label);
  });
  chatPickerFooter.textContent = group.label;
  updateEmojiNavigation();
});

chatEmojiGroupTabs.replaceChildren();
chatEmojiGroups.forEach((group,index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `chat-emoji-group-tab${index === 0 ? ' active' : ''}`;
  button.textContent = group.icon;
  button.title = group.label;
  button.setAttribute('aria-label',group.label);
  button.onclick = () => {
    chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab').forEach(tab => tab.classList.toggle('active',tab === button));
    chatPickerFooter.textContent = group.label;
    activeEmojiGroupIndex = index;
    updateEmojiNavigation();
    const title = chatEmojiGrid.querySelector(`[data-emoji-group="${group.id}"]`);
    if (title) {
      chatEmojiGrid.scrollTo({ top:title.offsetTop - chatEmojiGrid.offsetTop - 8 });
    }
  };
  chatEmojiGroupTabs.appendChild(button);
});
renderEmojiGroups();
// track which emoji section is in view so prev/next follow the scroll position
chatEmojiGrid.addEventListener('scroll',() => {
  const gridTop = chatEmojiGrid.getBoundingClientRect().top;
  const titles = [...chatEmojiGrid.querySelectorAll('.chat-emoji-section-title')];
  let active = -1;
  titles.forEach((title,index) => {
    if (title.getBoundingClientRect().top <= gridTop + 24) active = index;
  });
  activeEmojiGroupIndex = Math.max(0, active);
  chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab').forEach((tab,i) => {
    tab.classList.toggle('active',i === active);
    if (i === active) tab.scrollIntoView({ behavior:'smooth',block:'nearest',inline:'center' });
  });
  chatPickerFooter.textContent = active < 0 ? 'Recent' : chatEmojiGroups[active]?.label || 'Cảm xúc';
},{ passive:true });
chatEmojiPrev.onclick = () => {
  if (activeEmojiGroupIndex <= 0) return;
  chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab')[activeEmojiGroupIndex - 1].click();
};
chatEmojiNext.onclick = () => {
  if (activeEmojiGroupIndex >= chatEmojiGroups.length - 1) return;
  chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab')[activeEmojiGroupIndex + 1].click();
};
function updateEmojiNavigation() {
  chatEmojiPrev.disabled = activeEmojiGroupIndex <= 0;
  chatEmojiNext.disabled = activeEmojiGroupIndex >= chatEmojiGroups.length - 1;
  const active = chatEmojiGroupTabs.querySelector('.active');
  active?.scrollIntoView({ behavior:'smooth',block:'nearest',inline:'center' });
}
updateEmojiNavigation();
// user's added sticker packs, in their chosen order (per-user, saved on
// profile). Empty by default — the user picks packs in the ✏️ editor.
let stickerGroupOrder = [];
function applyStickerGroupOrder() {
  const byId = new Map(chatStickerGroups.map(group => [group.id,group]));
  return stickerGroupOrder.map(id => byId.get(id)).filter(Boolean);
}
chatStickerGroupTabs.replaceChildren();
applyStickerGroupOrder().forEach((group,index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `chat-sticker-group-tab${index === 0 ? ' active' : ''}`;
  button.title = group.label;
  button.appendChild(makeStickerImage(group.stickers[0], 'chat-sticker-item-img'));
  button.onclick = () => {
    chatStickerGroupTabs.querySelectorAll('.chat-sticker-group-tab').forEach(tab => tab.classList.toggle('active',tab === button));
    scrollToStickerGroup(index); // jump within the long all-packs list
  };
  chatStickerGroupTabs.appendChild(button);
});
// ✏️ at the end of the pack strip — opens the pack-order editor
const stickerEditTab = document.createElement('button');
stickerEditTab.type = 'button';
stickerEditTab.className = 'chat-sticker-group-tab chat-sticker-edit-tab';
stickerEditTab.title = 'Quản lý kho sticker';
stickerEditTab.textContent = '✏️';
stickerEditTab.onclick = () => openStickerOrderEditor();
chatStickerGroupTabs.appendChild(stickerEditTab);
renderChatPickerItems(chatStickerGroups[0].stickers,chatStickerGrid,'chat-sticker');
// one long scroll: Recent + every pack listed one after another (4 cells/row),
// each pack titled — with a search box to filter packs by name
function renderAllStickers(filter = '') {
  const query = filter.trim().toLowerCase();
  const groups = applyStickerGroupOrder().filter(group => !query || group.label.toLowerCase().includes(query));
  chatStickerGrid.replaceChildren();
  if (query) {
    if (!groups.length) {
      const empty = document.createElement('div');
      empty.className = 'chat-picker-recent';
      empty.textContent = 'Không có bộ sticker nào khớp.';
      chatStickerGrid.appendChild(empty);
    }
    groups.forEach(group => {
      const title = document.createElement('div');
      title.className = 'chat-emoji-section-title';
      title.textContent = group.label;
      chatStickerGrid.appendChild(title);
      renderChatPickerItems(group.stickers,chatStickerGrid,'chat-sticker');
    });
    return;
  }
  const recent = document.createElement('div');
  recent.className = 'chat-picker-recent';
  recent.textContent = 'Recent';
  chatStickerGrid.appendChild(recent);
  const recentGrid = document.createElement('div');
  recentGrid.className = 'chat-picker-recent-grid';
  recentGrid.id = 'chat-recent-sticker';
  chatStickerGrid.appendChild(recentGrid);
  chatRecentSticker = recentGrid;
  renderRecentChatSticker();
  groups.forEach(group => {
    const title = document.createElement('div');
    title.className = 'chat-emoji-section-title';
    title.textContent = group.label;
    chatStickerGrid.appendChild(title);
    renderChatPickerItems(group.stickers,chatStickerGrid,'chat-sticker');
  });
}
renderAllStickers();
// search box filters packs by name as you type
const chatStickerSearch = document.getElementById('chat-sticker-search');
chatStickerSearch.addEventListener('input',() => renderAllStickers(chatStickerSearch.value));
chatStickerSearch.addEventListener('keydown',event => {
  if (event.key === 'Escape') { chatStickerSearch.value = ''; renderAllStickers(); }
});
// pack tab strip kept as a quick jump bar: click scrolls to that pack
let activeStickerGroupIndex = 0;
function scrollToStickerGroup(index) {
  const titles = chatStickerGrid.querySelectorAll('.chat-emoji-section-title');
  const title = titles[index];
  if (title) chatStickerGrid.scrollTo({ top:title.offsetTop - chatStickerGrid.offsetTop - 4 });
}
chatStickerPrev.onclick = () => scrollToStickerGroup(Math.max(0, activeStickerGroupIndex - 1));
chatStickerNext.onclick = () => scrollToStickerGroup(Math.min(chatStickerGroups.length - 1, (parseInt(chatStickerGrid.dataset.section||'0',10)) + 1));
// ordered group list helper for all scroll/footer logic below
const orderedStickerGroups = applyStickerGroupOrder;
// track which pack section is currently in view for prev/next jumps
chatStickerGrid.addEventListener('scroll',() => {
  const gridTop = chatStickerGrid.getBoundingClientRect().top;
  const titles = [...chatStickerGrid.querySelectorAll('.chat-emoji-section-title')];
  let active = -1; // -1 = still in the Recent section
  titles.forEach((title,index) => {
    if (title.getBoundingClientRect().top <= gridTop + 24) active = index;
  });
  activeStickerGroupIndex = Math.max(0, active);
  chatStickerGrid.dataset.section = Math.max(0, active);
  chatStickerGroupTabs.querySelectorAll('.chat-sticker-group-tab').forEach((tab,i) => {
    tab.classList.toggle('active',i === active);
    if (i === active) tab.scrollIntoView({ behavior:'smooth',block:'nearest',inline:'center' });
  });
  chatPickerFooter.textContent = active < 0 ? 'Recent' : orderedStickerGroups()[active].label;
},{ passive:true });
chatStickerGroupTabs.querySelectorAll('.chat-sticker-group-tab').forEach((tab,index) => {
  tab.onclick = () => {
    chatStickerGroupTabs.querySelectorAll('.chat-sticker-group-tab').forEach(t => t.classList.toggle('active',t === tab));
    scrollToStickerGroup(index);
  };
});
// clicking a sticker in a sent message re-opens the picker scrolled to the
// sticker's pack, with that sticker briefly highlighted
function openStickerPickerAt(stickerId) {
  stickerId = legacyStickerIds[stickerId] || stickerId;
  const groupIndex = chatStickerGroups.findIndex(group => group.stickers.some(item => item.id === stickerId));
  const stickerTab = chatEmojiPicker.querySelector('[data-picker-tab="sticker"]');
  if (stickerTab) stickerTab.click();
  chatEmojiPicker.hidden = false;
  if (groupIndex >= 0) {
    scrollToStickerGroup(groupIndex);
    const group = chatStickerGroups[groupIndex];
    const memberIndex = group.stickers.findIndex(item => item.id === stickerId);
    const title = chatStickerGrid.querySelectorAll('.chat-emoji-section-title')[groupIndex];
    if (title && memberIndex >= 0) {
      // cells follow the title in pack order — walk siblings
      let cell = title.nextElementSibling;
      for (let i = 0; cell && i < memberIndex; i++) cell = cell.nextElementSibling;
      if (cell && cell.classList.contains('chat-sticker')) {
        cell.classList.add('sticker-flash');
        setTimeout(() => cell.classList.remove('sticker-flash'),1800);
      }
    }
  }
}
window.openStickerPickerAt = openStickerPickerAt;
// ✏️ pack manager: lists ALL packs — ✚ adds a pack to the user's collection,
// − removes it; added packs are sortable (drag or ↑/↓). Saved per-user.
function openStickerOrderEditor() {
  let overlay = document.getElementById('sticker-order-modal');
  if (overlay) { overlay.remove(); return; }
  overlay = document.createElement('div');
  overlay.id = 'sticker-order-modal';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(4,5,8,.72);display:flex;align-items:center;justify-content:center;padding:20px;';
  const modal = document.createElement('div');
  modal.style.cssText = 'width:380px;max-width:calc(100vw - 32px);max-height:78vh;overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);border-radius:14px;background:var(--panel);box-shadow:0 16px 40px rgba(0,0,0,.45);';
  const head = document.createElement('div');
  head.style.cssText = 'padding:16px 18px 8px;font-weight:800;font-size:15px;display:flex;justify-content:space-between;align-items:center;';
  head.innerHTML = '<span>Quản lý kho sticker</span><button type="button" style="border:0;background:transparent;color:var(--muted);font-size:16px;cursor:pointer;">✕</button>';
  head.querySelector('button').onclick = () => overlay.remove();
  const list = document.createElement('div');
  list.style.cssText = 'flex:1;min-height:0;overflow-y:auto;padding:4px 10px 10px;display:flex;flex-direction:column;gap:6px;';
  // search box to filter packs by name
  const search = document.createElement('input');
  search.type = 'text';
  search.placeholder = 'Tìm bộ sticker...';
  search.style.cssText = 'margin:2px 2px 10px;height:38px;border:1px solid var(--line);border-radius:9px;background:var(--panel2);color:var(--text);padding:0 12px;font-size:13px;outline:none;flex:none;';
  search.addEventListener('input',() => draw());
  search.addEventListener('keydown',event => { if (event.key === 'Escape') { search.value = ''; draw(); } });
  const commit = () => { draw(); saveStickerGroupOrder(); };
  const togglePack = id => {
    if (stickerGroupOrder.includes(id)) stickerGroupOrder = stickerGroupOrder.filter(item => item !== id);
    else stickerGroupOrder = [...stickerGroupOrder,id];
    commit();
  };
  const moveRow = (fromIndex,toIndex) => {
    const order = [...stickerGroupOrder];
    const [moved] = order.splice(fromIndex,1);
    order.splice(toIndex,0,moved);
    stickerGroupOrder = order;
    commit();
  };
  const btnStyle = 'width:30px;height:30px;border:1px solid var(--line);border-radius:8px;background:var(--panel2);color:var(--text);cursor:pointer;font-size:15px;';
  const draw = () => {
    const query = search.value.trim().toLowerCase();
    const added = applyStickerGroupOrder().filter(group => !query || group.label.toLowerCase().includes(query));
    list.replaceChildren();
    list.appendChild(search);
    // all packs, in the user's chosen order first, then the not-added ones
    const rest = chatStickerGroups.filter(group => !stickerGroupOrder.includes(group.id) && (!query || group.label.toLowerCase().includes(query)));
    if (!added.length && !rest.length) {
      const empty = document.createElement('div');
      empty.style.cssText = 'color:var(--muted);font-size:12px;text-align:center;padding:12px 0;';
      empty.textContent = 'Không có bộ sticker nào khớp.';
      list.appendChild(empty);
      return;
    }
    [...added,...rest].forEach(group => {
      const isAdded = stickerGroupOrder.includes(group.id);
      const addedIndex = stickerGroupOrder.indexOf(group.id);
      const row = document.createElement('div');
      row.draggable = isAdded;
      row.style.cssText = `display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:#20232e;${isAdded ? 'cursor:grab;' : 'opacity:.55;'}`;
      if (isAdded) {
        row.ondragstart = event => {
          event.dataTransfer.setData('text/plain',String(addedIndex));
          event.dataTransfer.effectAllowed = 'move';
          row.style.opacity = '.45';
        };
        row.ondragend = () => { row.style.opacity = ''; };
        row.ondragover = event => {
          event.preventDefault();
          event.dataTransfer.dropEffect = 'move';
          row.style.outline = '2px solid var(--accent)';
        };
        row.ondragleave = () => { row.style.outline = ''; };
        row.ondrop = event => {
          event.preventDefault();
          row.style.outline = '';
          const fromIndex = Number(event.dataTransfer.getData('text/plain'));
          if (Number.isInteger(fromIndex) && fromIndex !== addedIndex) moveRow(fromIndex,addedIndex);
        };
      }
      const preview = makeStickerImage(group.stickers[0], 'chat-sticker-item-img', false);
      preview.style.setProperty('width','34px');
      preview.style.setProperty('height','34px');
      preview.style.setProperty('flex','none');
      const label = document.createElement('span');
      label.style.cssText = 'flex:1;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      label.textContent = group.label;
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.textContent = isAdded ? '−' : '+';
      toggle.style.cssText = btnStyle + (isAdded ? 'background:var(--accent);border-color:var(--accent);color:#fff;' : 'background:var(--green);border-color:var(--green);color:#08281e;');
      toggle.onclick = () => togglePack(group.id);
      row.append(preview,label,toggle);
      if (isAdded) {
        const up = document.createElement('button');
        up.type = 'button'; up.textContent = '↑';
        up.style.cssText = btnStyle;
        up.disabled = addedIndex === 0;
        up.onclick = () => moveRow(addedIndex,addedIndex - 1);
        const down = document.createElement('button');
        down.type = 'button'; down.textContent = '↓';
        down.style.cssText = btnStyle;
        down.disabled = addedIndex === stickerGroupOrder.length - 1;
        down.onclick = () => moveRow(addedIndex,addedIndex + 1);
        row.append(up,down);
      }
      list.appendChild(row);
    });
  };
  draw();
  modal.append(head,list);
  overlay.appendChild(modal);
  overlay.addEventListener('click',event => { if (event.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}
function saveStickerGroupOrder() {
  if (!currentUser) return;
  set(ref(database,`users/${currentUser.uid}/settings/stickerGroupOrder`),stickerGroupOrder).catch(error => console.error(error));
  renderAllStickers();
  rebuildStickerGroupTabs();
}
function rebuildStickerGroupTabs() {
  // rebuild pack tab strip to match the new order
  chatStickerGroupTabs.replaceChildren();
  applyStickerGroupOrder().forEach((group,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `chat-sticker-group-tab${index === activeStickerGroupIndex ? ' active' : ''}`;
    button.title = group.label;
    button.appendChild(makeStickerImage(group.stickers[0], 'chat-sticker-item-img'));
    button.onclick = () => {
      chatStickerGroupTabs.querySelectorAll('.chat-sticker-group-tab').forEach(tab => tab.classList.toggle('active',tab === button));
      scrollToStickerGroup(index); // jump within the long all-packs list
    };
    chatStickerGroupTabs.appendChild(button);
  });
  const editTab = document.createElement('button');
  editTab.type = 'button';
  editTab.className = 'chat-sticker-group-tab chat-sticker-edit-tab';
  editTab.title = 'Quản lý kho sticker';
  editTab.textContent = '✏️';
  editTab.onclick = () => openStickerOrderEditor();
  chatStickerGroupTabs.appendChild(editTab);
}
// Sticker & GIF tabs are VIP-only — non-VIP sees them locked with a VIP badge
function applyVipPickerTabs() {
  const isVip = !!currentProfile?.vip;
  chatEmojiPicker.querySelectorAll('.chat-picker-tab-vip').forEach(tab => {
    tab.classList.toggle('locked',!isVip);
    tab.title = isVip ? '' : 'Chỉ thành viên VIP';
  });
}
applyVipPickerTabs();
chatEmojiPicker.querySelectorAll('[data-picker-tab]').forEach(tab => {
  tab.onclick = () => {
    if (tab.classList.contains('locked')) { toast('Sticker và GIF chỉ dành cho thành viên VIP ⭐'); return; }
    const mode = tab.dataset.pickerTab;
    const sticker = mode === 'sticker';
    const gif = mode === 'gif';
    chatEmojiPicker.querySelectorAll('[data-picker-tab]').forEach(item => item.classList.toggle('active',item === tab));
    chatEmojiGrid.hidden = sticker;
    chatStickerPanel.hidden = !sticker;
    chatGifPanel.hidden = !gif;
    chatEmojiGrid.hidden = sticker || gif;
    chatEmojiGroupTabs.hidden = sticker || gif;
    chatStickerGroupTabs.hidden = !sticker;
    chatEmojiGroupNavigation.hidden = sticker || gif;
    chatStickerGroupNavigation.hidden = !sticker;
    if (sticker) { chatStickerSearch.value = ''; renderAllStickers(); }
    chatPickerFooter.textContent = sticker ? 'Recent' : gif ? 'GIF' : document.querySelector('.chat-emoji-group-tab.active')?.title || 'Cảm xúc';
    if (gif) loadGiphyTrending();
  };
});
chatEmojiButton.onclick = () => {
  const wasHidden = chatEmojiPicker.hidden;
  chatEmojiPicker.hidden = !wasHidden;
  if (!wasHidden) return;
  const emojiTab = chatEmojiPicker.querySelector('[data-picker-tab="emoji"]');
  const stickerTab = chatEmojiPicker.querySelector('[data-picker-tab="sticker"]');
  emojiTab.classList.add('active');
  stickerTab.classList.remove('active');
  chatEmojiGrid.hidden = false;
  chatStickerPanel.hidden = true;
  chatGifPanel.hidden = true;
  chatEmojiGroupTabs.hidden = false;
  chatStickerGroupTabs.hidden = true;
  chatEmojiGroupTabs.querySelectorAll('.chat-emoji-group-tab').forEach((tab,index) => tab.classList.toggle('active',index === 0));
  chatPickerFooter.textContent = 'Cảm xúc';
  chatEmojiGrid.scrollTop = 0;
  chatEmojiGroupNavigation.hidden = false;
  chatStickerGroupNavigation.hidden = true;
  activeEmojiGroupIndex = 0;
  updateEmojiNavigation();
};
async function loadGiphy(query = '') {
  if (!giphyApiKey) {
    chatGifGrid.replaceChildren();
    const status = document.createElement('div');
    status.className = 'chat-gif-status';
    status.textContent = 'Chưa cấu hình Giphy.';
    chatGifGrid.appendChild(status);
    return;
  }
  const requestId = ++giphyRequestId;
  chatGifGrid.replaceChildren();
  const status = document.createElement('div');
  status.className = 'chat-gif-status';
  status.textContent = 'Đang tải GIF...';
  chatGifGrid.appendChild(status);
  const endpoint = query ? 'search' : 'trending';
  const params = new URLSearchParams({
    api_key:giphyApiKey,
    limit:'24',
    rating:'g',
    lang:'vi'
  });
  if (query) params.set('q',query);
  try {
    const response = await fetch(`${giphyApiBase}/${endpoint}?${params}`);
    if (!response.ok) throw new Error(`Giphy ${response.status}`);
    const payload = await response.json();
    if (requestId !== giphyRequestId) return;
    chatGifGrid.replaceChildren();
    if (!payload.data?.length) {
      status.textContent = 'Không tìm thấy GIF.';
      chatGifGrid.appendChild(status);
      return;
    }
    payload.data.forEach(gif => {
      const url = gif.images?.fixed_width?.url;
      if (!url) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chat-gif';
      button.title = gif.title || 'GIF';
      const image = document.createElement('img');
      image.src = url;
      image.alt = gif.title || 'GIF';
      image.loading = 'lazy';
      button.appendChild(image);
      button.onclick = () => sendGif(gif);
      chatGifGrid.appendChild(button);
    });
  } catch (error) {
    console.error(error);
    if (requestId !== giphyRequestId) return;
    status.textContent = 'Không tải được GIF.';
    chatGifGrid.replaceChildren(status);
  }
}
function loadGiphyTrending() {
  if (!chatGifSearch.value.trim()) loadGiphy();
}
chatGifSearch.addEventListener('input',() => {
  clearTimeout(giphySearchTimer);
  giphySearchTimer = setTimeout(() => loadGiphy(chatGifSearch.value.trim()),350);
});
document.addEventListener('click',event => {
  if (!event.target.closest('.chat-box') && !event.target.closest('#chat-emoji-picker')) chatEmojiPicker.hidden = true;
});

const reactionPicker = document.getElementById('reaction-picker');
const voiceToggleButton = document.getElementById('voice-toggle');
voiceToggleButton.onclick = event => {
  event.stopPropagation();
  if (voiceEnabled) voiceShowInCallMenu();
  else voiceToggle('auto'); // VIP joins talking directly; non-VIP joins as listener
};
document.addEventListener('click', event => {
  const menu = document.getElementById('voice-menu');
  if (menu && !menu.contains(event.target) && event.target !== voiceToggleButton) menu.remove();
  // mobile autoplay unlock: resume AudioContext + retry paused/blocked audio
  if (voiceAnalyserCtx && voiceAnalyserCtx.state === 'suspended') voiceAnalyserCtx.resume().catch(()=>{});
  Object.values(voicePeers).forEach(p => {
    if (p.playBlocked && p.audioEl) {
      // user gesture now available — unmute and play for real
      p.audioEl.muted = false;
      p.audioEl.play().then(() => { p.playBlocked = false; _vlog('audio unlocked after tap', uid_key_of(p)); }).catch(()=>{});
    } else if (p.audioEl && p.audioEl.paused) p.audioEl.play().catch(()=>{});
  });
});
voiceToggleButton.oncontextmenu = event => {
  event.preventDefault();
  if (voiceEnabled) voiceToggleMute();
  else voiceToggle('listen');
};

voiceToggleButton.addEventListener('touchmove', () => {
  if (voicePressTimer) { clearTimeout(voicePressTimer); voicePressTimer = null; }
}, { passive: true });
window.updateVoiceButton = updateVoiceButton;
const reactionPickerButton = document.getElementById('reaction-picker-button');
reactionPickerButton.onclick = () => {
  reactionPicker.hidden = !reactionPicker.hidden;
  if (reactionPicker.hidden) hideStickerPreview();
};
document.addEventListener('click',event => {
  if (!event.target.closest('.reaction-bar')) { reactionPicker.hidden = true; hideStickerPreview(); }
});
// touch devices fire mouseover without a matching mouseout — auto-hide the
// preview so it can't linger on screen
function autoHideTouchPreview() {
  if (!('ontouchstart' in window)) return;
  setTimeout(hideStickerPreview,900);
}
document.addEventListener('touchstart',autoHideTouchPreview,{ passive:true });
// emoji / sticker tabs inside the reaction picker
const reactionStickerGrid = document.getElementById('reaction-sticker-grid');
const reactionPickerFooter = document.getElementById('reaction-picker-footer');
const reactionPackTabs = document.getElementById('reaction-pack-tabs');
const reactionPackPrev = document.getElementById('reaction-pack-prev');
const reactionPackNext = document.getElementById('reaction-pack-next');
let reactionPreviewBound = false;
let reactionPackTabBound = false;
// footer pack strip: one icon per added pack (like the chat picker footer)
function rebuildReactionPackTabs() {
  const groups = applyStickerGroupOrder();
  reactionPackTabs.replaceChildren();
  groups.forEach((group,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'reaction-pack-tab';
    button.title = group.label;
    button.appendChild(makeStickerImage(group.stickers[0],'reaction-sticker-img',false));
    button.onclick = () => {
      reactionPackTabs.querySelectorAll('.reaction-pack-tab').forEach(tab => tab.classList.toggle('active',tab === button));
      const title = reactionStickerGrid.querySelectorAll('.reaction-sticker-pack-title')[index];
      if (title) reactionStickerGrid.scrollTo({ top:title.offsetTop - reactionStickerGrid.offsetTop - 4 });
    };
    reactionPackTabs.appendChild(button);
  });
}
function updateReactionPackTabs(activeIndex) {
  reactionPackTabs.querySelectorAll('.reaction-pack-tab').forEach((tab,i) => {
    tab.classList.toggle('active',i === activeIndex);
    if (i === activeIndex) tab.scrollIntoView({ behavior:'smooth',block:'nearest',inline:'center' });
  });
  reactionPackPrev.disabled = activeIndex <= 0;
  reactionPackNext.disabled = activeIndex < 0 || activeIndex >= applyStickerGroupOrder().length - 1;
}
reactionPackPrev.onclick = () => {
  const active = [...reactionPackTabs.children].findIndex(tab => tab.classList.contains('active'));
  const target = Math.max(0,(active < 0 ? 0 : active - 1));
  reactionPackTabs.children[target]?.click();
};
reactionPackNext.onclick = () => {
  const active = [...reactionPackTabs.children].findIndex(tab => tab.classList.contains('active'));
  const target = Math.min(reactionPackTabs.children.length - 1,active + 1);
  reactionPackTabs.children[target]?.click();
};
if (!reactionPackTabBound) {
  reactionPackTabBound = true;
  reactionStickerGrid.addEventListener('scroll',() => {
    const gridTop = reactionStickerGrid.getBoundingClientRect().top;
    const titles = [...reactionStickerGrid.querySelectorAll('.reaction-sticker-pack-title')];
    let active = -1;
    titles.forEach((title,index) => {
      if (title.getBoundingClientRect().top <= gridTop + 20) active = index;
    });
    updateReactionPackTabs(active);
  },{ passive:true });
}
// same pack list/order as the chat picker (user's added packs), grouped by
// pack with titles — minus the Recent section. Rebuilt on each open so it
// stays in sync with the ✏️ pack manager.
function renderReactionStickerTab() {
  reactionStickerGrid.replaceChildren();
  const groups = applyStickerGroupOrder();
  if (!groups.length) {
    const empty = document.createElement('div');
    empty.className = 'reaction-sticker-empty';
    empty.textContent = 'Thêm bộ sticker bằng ✏️ trong tab Sticker của chat';
    reactionStickerGrid.appendChild(empty);
    rebuildReactionPackTabs();
    updateReactionPackTabs(-1);
    return;
  }
  groups.forEach(group => {
    const title = document.createElement('div');
    title.className = 'reaction-sticker-pack-title';
    title.textContent = group.label;
    reactionStickerGrid.appendChild(title);
    group.stickers.forEach(sticker => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'reaction-sticker-item';
      button.title = sticker.label;
      button.dataset.stickerId = sticker.id;
      button.appendChild(makeStickerImage(sticker,'reaction-sticker-img',false));
      button.onclick = () => {
        hideStickerPreview();
        reactionPicker.hidden = true;
        showReaction(sticker.id,currentProfile.displayName);
            if (currentRoomCode) set(push(ref(database,`rooms/${currentRoomCode}/reactions`)),{ reaction:sticker.id,uid:currentUser.uid,name:currentProfile.displayName,createdAt:serverTimestamp() });
      };
      reactionStickerGrid.appendChild(button);
    });
  });
  rebuildReactionPackTabs();
  updateReactionPackTabs(0);
  reactionStickerGrid.scrollTop = 0;
}
if (!reactionPreviewBound) {
  reactionPreviewBound = true;
  // hover preview like the chat sticker picker
  reactionStickerGrid.addEventListener('mouseover',event => {
    const hovered = event.target.closest('.reaction-sticker-item');
    if (!hovered) return;
    const found = resolveStickerId(hovered.dataset.stickerId);
    if (found) showStickerPreview(found,hovered);
  });
  reactionStickerGrid.addEventListener('mouseout',event => {
    if (event.target.closest('.reaction-sticker-item')) hideStickerPreview();
  });
  reactionStickerGrid.addEventListener('mouseleave',hideStickerPreview);
  reactionStickerGrid.addEventListener('scroll',hideStickerPreview,true);
}
// wheel over the pack strip scrolls it horizontally
reactionPackTabs.addEventListener('wheel',event => {
  if (!event.deltaY) return;
  event.preventDefault();
  reactionPackTabs.scrollLeft += event.deltaY;
},{ passive:false });
reactionPicker.querySelectorAll('.reaction-picker-tab').forEach(tab => {
  tab.onclick = () => {
    reactionPicker.querySelectorAll('.reaction-picker-tab').forEach(item => item.classList.toggle('active',item === tab));
    const page = tab.dataset.reactionTab;
    reactionPicker.querySelectorAll('.reaction-picker-page').forEach(item => { item.hidden = item.dataset.reactionPage !== page; });
    reactionPickerFooter.hidden = page !== 'sticker';
    if (page === 'sticker') renderReactionStickerTab();
  };
});
document.querySelectorAll('.reaction').forEach(button => {
  button.onclick = () => {
    if (button.dataset.vipOnly && !currentProfile?.vip) return;
    const reaction = button.dataset.reaction;
    showReaction(reaction,currentProfile.displayName);
    reactionPicker.hidden = true;
    if (currentRoomCode) set(push(ref(database, `rooms/${currentRoomCode}/reactions`)), { reaction,uid:currentUser.uid,name:currentProfile.displayName,createdAt:serverTimestamp() });
  };
});

function syncReactionPermissions() {
  document.querySelectorAll('.reaction[data-vip-only]').forEach(button => {
    button.hidden = !currentProfile?.vip;
  });
  reactionPicker.hidden = true;
}

function showReaction(reaction,reactorName = '') {
  // sticker reactions: one big sticker popping in the centre of the player;
  // emoji reactions: a burst of icons drifting toward screen centre
  const sticker = resolveStickerId(reaction);
  if (sticker) {
    showStickerReaction(sticker,reactorName);
    return;
  }
  const count = 6 + Math.floor(Math.random() * 3); // 6-8 icons
  for (let i = 0;i < count;i++) spawnReactionIcon(reaction,i);
}

function showStickerReaction(sticker,reactorName = '') {
  const wrap = document.getElementById('video-wrap');
  if (!wrap) return;
  const element = document.createElement('div');
  element.className = 'sticker-reaction-center';
  element.appendChild(makeStickerImage(sticker,'reaction-fly-img',false));
  if (reactorName) {
    const label = document.createElement('div');
    label.className = 'sticker-reaction-name';
    label.textContent = reactorName;
    element.appendChild(label);
  }
  wrap.appendChild(element);
  setTimeout(() => element.remove(),2200);
}

// emoji burst: several icons starting at the picker, spread across the player
function spawnReactionIcon(reaction,index) {
  const delay = index * 90 + Math.random() * 60;
  if (isVideoFullscreen()) {
    setTimeout(() => {
      const element = document.createElement('div');
      element.className = 'fullscreen-reaction';
      element.textContent = reaction;
      element.style.left = `${20 + Math.random() * 60}%`;
      element.style.bottom = `${40 + Math.random() * 60}px`;
      document.getElementById('video-wrap').appendChild(element);
      setTimeout(() => element.remove(),2400);
    },delay);
    return;
  }
  setTimeout(() => {
    const anchor = document.getElementById('reaction-picker-button')?.getBoundingClientRect();
    const player = document.getElementById('video-wrap')?.getBoundingClientRect();
    const element = document.createElement('div');
    element.className = 'floating-reaction';
    element.textContent = reaction;
    if (anchor && player) {
      // spread horizontally across the middle 60% of the player
      element.style.left = `${player.left + player.width * (0.2 + Math.random() * 0.6) - 24}px`;
      element.style.bottom = `${window.innerHeight - player.bottom + 12 + Math.random() * 50}px`;
    } else if (anchor) {
      element.style.left = `${anchor.left + anchor.width / 2 - 24 + (Math.random() * 36 - 18)}px`;
      element.style.bottom = `${window.innerHeight - anchor.top + 6}px`;
    }
    element.style.setProperty('--drift',(Math.random()*120-60)+'px');
    document.body.appendChild(element);
    setTimeout(() => element.remove(),2300);
  },delay);
}

const videoWrap = document.getElementById('video-wrap');
const fullscreenMessages = document.getElementById('fullscreen-messages');
const fullscreenToggle = document.getElementById('fullscreen-toggle');
const lightsDimmer = document.getElementById('lights-dimmer');
const lightsToggle = document.getElementById('lights-toggle');
const roomSidebar = document.querySelector('.sidebar');
const roomHeader = document.querySelector('.room-head');
const fullscreenMessagesPositionStoragePrefix = 'rap-dem-fullscreen-messages-position:';
const fullscreenMiniChatSizeStoragePrefix = 'rap-dem-fullscreen-mini-chat-size:';
const fullscreenClockPositionStoragePrefix = 'rap-dem-fullscreen-clock-position:';
const fullscreenClockSizeStoragePrefix = 'rap-dem-fullscreen-clock-size:';
const fullscreenClock = document.getElementById('fullscreen-clock');
const fullscreenClockTime = document.getElementById('fullscreen-clock-time');
const fullscreenClockToggle = document.getElementById('settings-fullscreen-clock-visible');
const fullscreenMiniChat = document.getElementById('fullscreen-mini-chat');
const fullscreenMiniChatMessages = document.getElementById('fullscreen-mini-chat-messages');
let fullscreenMiniChatDateScrollSuppressedUntil = 0;
let fullscreenMiniChatScrollInputUntil = 0;
const markFullscreenMiniChatScrollInput = () => {
  fullscreenMiniChatScrollInputUntil = performance.now() + 1000;
};
fullscreenMiniChatMessages.addEventListener('wheel',markFullscreenMiniChatScrollInput,{ passive:true });
fullscreenMiniChatMessages.addEventListener('touchmove',markFullscreenMiniChatScrollInput,{ passive:true });
fullscreenMiniChatMessages.addEventListener('pointerdown',event => {
  if (event.target === fullscreenMiniChatMessages) markFullscreenMiniChatScrollInput();
});
fullscreenMiniChatMessages.addEventListener('pointermove',event => {
  if (event.buttons) markFullscreenMiniChatScrollInput();
});
fullscreenMiniChatMessages.addEventListener(
  'scroll',
  () => {
    if (performance.now() <= fullscreenMiniChatScrollInputUntil) {
      showChatDateIndicator(fullscreenMiniChatMessages,fullscreenMiniChatDateScrollSuppressedUntil);
    }
  },
  { passive:true }
);
const fullscreenMiniChatInput = document.getElementById('fullscreen-mini-chat-input');
const fullscreenMiniChatReplyPreview = document.getElementById('fullscreen-mini-chat-reply-preview');
const fullscreenChatAlwaysVisibleToggle = document.getElementById('settings-fullscreen-chat-always-visible');
const fullscreenBrightnessOverlay = document.getElementById('fullscreen-brightness-overlay');
const fullscreenGestureZones = Array.from(document.querySelectorAll('.fullscreen-gesture-zone'));
const fullscreenGestureIndicator = document.getElementById('fullscreen-gesture-indicator');
const fullscreenGestureIcon = document.getElementById('fullscreen-gesture-icon');
const fullscreenGestureValue = document.getElementById('fullscreen-gesture-value');
const fullscreenBrightnessStorageKey = 'rap-dem-fullscreen-brightness';
const fullscreenVolumeStorageKey = 'rap-dem-fullscreen-volume';
const fullscreenGestureMinBrightness = 0.05;
const fullscreenGestureMinVolume = 0;
const savedFullscreenBrightness = Number(localStorage.getItem(fullscreenBrightnessStorageKey));
const savedFullscreenVolume = Number(localStorage.getItem(fullscreenVolumeStorageKey));
let fullscreenBrightness = Number.isFinite(savedFullscreenBrightness) && localStorage.getItem(fullscreenBrightnessStorageKey) !== null
  ? Math.min(1,Math.max(fullscreenGestureMinBrightness,savedFullscreenBrightness))
  : 1;
let fullscreenVolume = Number.isFinite(savedFullscreenVolume) && localStorage.getItem(fullscreenVolumeStorageKey) !== null
  ? Math.min(1,Math.max(fullscreenGestureMinVolume,savedFullscreenVolume))
  : 1;
let fullscreenGesture = null;
let lastFullscreenSeekTap = null;
let fullscreenGestureIndicatorTimer = null;
let fullscreenGestureVolumeRestoreTimer = null;
document.addEventListener('click',event => {
  if (event.target.closest('#fullscreen-mini-chat-messages .message-like-button,#fullscreen-mini-chat-messages .message-reaction')) return;
  fullscreenMiniChatMessages.querySelectorAll('.message.reaction-picker-open').forEach(message => {
    message.classList.remove('reaction-picker-open');
    message.querySelector('.message-like-button')?.setAttribute('aria-expanded','false');
  });
});
let fullscreenControlsTimer = null;
let fullscreenMessagesDrag = null;
let fullscreenMessagesPositionRestored = false;
let fullscreenClockDrag = null;
let fullscreenClockTimer = null;
const fullscreenClockFormatter = new Intl.DateTimeFormat(undefined,{
  hour:'2-digit',
  minute:'2-digit',
  hourCycle:'h23'
});

function clearFullscreenMessageCards() {
  fullscreenMessages.querySelectorAll('.fullscreen-message').forEach(message => message.remove());
}

function renderFullscreenMiniChatMessages() {
  const dateIndicator = document.createElement('div');
  dateIndicator.className = 'chat-scroll-date fullscreen-mini-chat-scroll-date';
  dateIndicator.hidden = true;
  dateIndicator.appendChild(document.createElement('span'));
  fullscreenMiniChatMessages.replaceChildren(dateIndicator);
  if (!fullscreenChatAlwaysVisible || !isVideoFullscreen()) return;

  document.querySelectorAll('#messages .message-date-separator,#messages .message').forEach(message => {
    const miniMessage = message.cloneNode(true);
    if (miniMessage.classList.contains('message')) {
      miniMessage.classList.add('fullscreen-mini-chat-message-row');
      bindFullscreenMiniChatMessage(miniMessage);
    }
    fullscreenMiniChatMessages.appendChild(miniMessage);
  });
  fullscreenMiniChatDateScrollSuppressedUntil = performance.now() + 120;
  fullscreenMiniChatMessages.scrollTop = fullscreenMiniChatMessages.scrollHeight;
}

function bindFullscreenMiniChatMessage(message) {
  const likeButton = message.querySelector('.message-like-button');
  const setPickerOpen = isOpen => {
    if (!likeButton) return;
    if (isOpen) {
      fullscreenMiniChatMessages.querySelectorAll('.message.reaction-picker-open').forEach(openMessage => {
        openMessage.classList.remove('reaction-picker-open');
        openMessage.querySelector('.message-like-button')?.setAttribute('aria-expanded','false');
      });
    }
    message.classList.toggle('reaction-picker-open',isOpen);
    likeButton.setAttribute('aria-expanded',String(isOpen));
  };
  likeButton && (likeButton.onclick = event => {
    event.stopPropagation();
    setPickerOpen(!message.classList.contains('reaction-picker-open'));
  });
  message.querySelectorAll('.message-reaction').forEach(button => {
    button.onclick = () => {
      reactToMessage(button.dataset.message,button.dataset.emoji);
      setPickerOpen(false);
    };
  });
  message.querySelector('.message-reply-button')?.addEventListener('click',event => {
    event.stopPropagation();
    setPickerOpen(false);
    setReplyDraft({
      messageId:message.dataset.messageId,
      name:message.dataset.senderName,
      text:message.dataset.senderText,
      uid:message.dataset.senderUid,
      sticker:message.dataset.senderSticker || ''
    },false);
    fullscreenMiniChatInput.focus();
  });
}

function restoreFullscreenMiniChatSize() {
  fullscreenMiniChat.style.removeProperty('width');
  fullscreenMiniChat.style.removeProperty('height');
  if (!currentRoomCode) return;
  const savedSize = localStorage.getItem(`${fullscreenMiniChatSizeStoragePrefix}${currentRoomCode}`);
  if (!savedSize) return;
  const [widthRatio,heightRatio] = savedSize.split(',').map(Number);
  if (!Number.isFinite(widthRatio) || !Number.isFinite(heightRatio)) return;
  const bounds = videoWrap.getBoundingClientRect();
  const maxWidth = Math.max(160,bounds.width - 40);
  const maxHeight = Math.max(120,bounds.height - 32);
  const width = Math.max(Math.min(220,maxWidth),Math.min(maxWidth,widthRatio * bounds.width));
  const height = Math.max(Math.min(160,maxHeight),Math.min(maxHeight,heightRatio * bounds.height));
  fullscreenMiniChat.style.width = `${width}px`;
  fullscreenMiniChat.style.height = `${height}px`;
}

function saveFullscreenMiniChatSize() {
  if (!fullscreenChatAlwaysVisible || fullscreenMiniChat.hidden || !isVideoFullscreen() || !currentRoomCode) return;
  const chatBounds = fullscreenMiniChat.getBoundingClientRect();
  const videoBounds = videoWrap.getBoundingClientRect();
  if (!videoBounds.width || !videoBounds.height) return;
  localStorage.setItem(
    `${fullscreenMiniChatSizeStoragePrefix}${currentRoomCode}`,
    `${chatBounds.width / videoBounds.width},${chatBounds.height / videoBounds.height}`
  );
}

function updateFullscreenClock() {
  fullscreenClockTime.textContent = fullscreenClockFormatter.format(new Date());
}

// Swipe gestures in fullscreen (like the YouTube app): swipe up/down on the
// left half to raise/lower brightness, on the right half for volume.
function getFullscreenVideoElement() {
  return document.getElementById('hls-video');
}

function applyFullscreenBrightness(value) {
  fullscreenBrightness = Math.min(1,Math.max(fullscreenGestureMinBrightness,value));
  fullscreenBrightnessOverlay.style.setProperty('--fullscreen-brightness',fullscreenBrightness);
  localStorage.setItem(fullscreenBrightnessStorageKey,fullscreenBrightness);
}

function applyFullscreenVolume(value) {
  fullscreenVolume = Math.min(1,Math.max(fullscreenGestureMinVolume,value));
  if (currentMedia?.type === 'youtube' && window.ytReady && window.ytPlayer?.setVolume) {
    try {
      window.ytPlayer.setVolume(Math.round(fullscreenVolume * 100));
      if (fullscreenVolume > 0 && window.ytPlayer.unMute) window.ytPlayer.unMute();
      if (fullscreenVolume <= 0 && window.ytPlayer.mute) window.ytPlayer.mute();
    } catch (error) {}
  }
  const video = getFullscreenVideoElement();
  if (video) {
    video.volume = fullscreenVolume;
    if (fullscreenVolume <= 0) video.muted = true;
    else video.muted = false;
  }
  localStorage.setItem(fullscreenVolumeStorageKey,fullscreenVolume);
}

function showFullscreenGestureIndicator(icon,text) {
  fullscreenGestureIcon.textContent = icon;
  fullscreenGestureValue.textContent = text;
  fullscreenGestureIndicator.classList.add('show');
  clearTimeout(fullscreenGestureIndicatorTimer);
  fullscreenGestureIndicatorTimer = setTimeout(() => fullscreenGestureIndicator.classList.remove('show'),900);
}

function hideFullscreenGestureIndicator() {
  clearTimeout(fullscreenGestureIndicatorTimer);
  fullscreenGestureIndicator.classList.remove('show');
}

function restoreFullscreenGestureVolume() {
  // Re-apply the saved volume to the active player (HLS element or YouTube iframe).
  applyFullscreenVolume(fullscreenVolume);
}

function resetFullscreenGestureState() {
  fullscreenGesture = null;
  hideFullscreenGestureIndicator();
}

function handleFullscreenGestureStart(event) {
  if (!isVideoFullscreen() || !currentMedia || fullscreenGesture) return;
  if (!event.isPrimary) return;
  const target = event.target.closest?.('.fullscreen-gesture-zone');
  if (!target) return;
  const bounds = videoWrap.getBoundingClientRect();
  fullscreenGesture = {
    pointerId:event.pointerId,
    side:target.dataset.gestureSide,
    startX:event.clientX,
    startY:event.clientY,
    startValue:target.dataset.gestureSide === 'brightness' ? fullscreenBrightness : fullscreenVolume,
    range:Math.max(120,bounds.height * 0.6),
    moved:false
  };
  target.setPointerCapture(event.pointerId);
}

function handleFullscreenGestureMove(event) {
  if (!fullscreenGesture || event.pointerId !== fullscreenGesture.pointerId) return;
  if (Math.hypot(event.clientX - fullscreenGesture.startX,event.clientY - fullscreenGesture.startY) >= 10) {
    fullscreenGesture.moved = true;
  }
  if (!fullscreenGesture.moved) return;
  const deltaRatio = (fullscreenGesture.startY - event.clientY) / fullscreenGesture.range;
  const isBrightness = fullscreenGesture.side === 'brightness';
  const startValue = fullscreenGesture.startValue;
  const value = Math.min(1,Math.max(isBrightness ? fullscreenGestureMinBrightness : fullscreenGestureMinVolume,startValue + deltaRatio));
  if (isBrightness) {
    applyFullscreenBrightness(value);
    showFullscreenGestureIndicator('☀',`${Math.round(fullscreenBrightness * 100)}%`);
  } else {
    applyFullscreenVolume(value);
    showFullscreenGestureIndicator('🔊',`${Math.round(fullscreenVolume * 100)}%`);
  }
}

function handleFullscreenGestureEnd(event) {
  if (!fullscreenGesture || event.pointerId !== fullscreenGesture.pointerId) return;
  const gesture = fullscreenGesture;
  if (event.type === 'pointerup' && !gesture.moved && /Android/i.test(navigator.userAgent)) {
    registerFullscreenSeekTap(gesture.side);
  }
  resetFullscreenGestureState();
}

function registerFullscreenSeekTap(side) {
  const now = performance.now();
  if (lastFullscreenSeekTap?.side === side && now - lastFullscreenSeekTap.time <= 350) {
    lastFullscreenSeekTap = null;
    seekFullscreenVideo(side === 'brightness' ? -10 : 10);
    return;
  }
  lastFullscreenSeekTap = { side,time:now };
}

function seekFullscreenVideo(offset) {
  if (!currentMedia) return;
  try {
    if (currentMedia.type === 'youtube' && window.ytReady && window.ytPlayer?.getCurrentTime && window.ytPlayer?.seekTo) {
      const duration = window.ytPlayer.getDuration?.() || Infinity;
      const time = Math.max(0,Math.min(duration,window.ytPlayer.getCurrentTime() + offset));
      window.ytPlayer.seekTo(time,true);
    } else {
      const video = getFullscreenVideoElement();
      if (!video || !Number.isFinite(video.currentTime) || video.duration === 0) return;
      const duration = Number.isFinite(video.duration) ? video.duration : Infinity;
      video.currentTime = Math.max(0,Math.min(duration,video.currentTime + offset));
    }
    showFullscreenGestureIndicator(offset < 0 ? '↶' : '↷',`${Math.abs(offset)}s`);
    broadcastSync('seek');
  } catch (error) {
    console.error('Không thể tua video.',error);
  }
}

fullscreenGestureZones.forEach(zone => {
  zone.addEventListener('pointerdown',handleFullscreenGestureStart);
  zone.addEventListener('pointermove',handleFullscreenGestureMove);
  zone.addEventListener('pointerup',handleFullscreenGestureEnd);
  zone.addEventListener('pointercancel',handleFullscreenGestureEnd);
});

applyFullscreenBrightness(fullscreenBrightness);
restoreFullscreenGestureVolume();

function resetFullscreenClockGeometry() {
  fullscreenClockDrag = null;
  fullscreenClock.style.removeProperty('left');
  fullscreenClock.style.removeProperty('top');
  fullscreenClock.style.removeProperty('width');
  fullscreenClock.style.removeProperty('height');
  fullscreenClock.style.removeProperty('font-size');
}

function restoreFullscreenClockGeometry() {
  if (!currentRoomCode) return;
  const bounds = videoWrap.getBoundingClientRect();
  const savedSize = localStorage.getItem(`${fullscreenClockSizeStoragePrefix}${currentRoomCode}`);
  if (savedSize) {
    const [widthRatio,heightRatio] = savedSize.split(',').map(Number);
    if (Number.isFinite(widthRatio) && Number.isFinite(heightRatio)) {
      const savedWidth = widthRatio * bounds.width;
      const savedHeight = heightRatio * bounds.height;
      const wasPreviousDefaultSize = (
        (Math.abs(savedWidth - 180) <= 3 && Math.abs(savedHeight - 68) <= 3) ||
        (Math.abs(savedWidth - 150) <= 3 && Math.abs(savedHeight - 56) <= 3)
      );
      if (!wasPreviousDefaultSize) {
        fullscreenClock.style.width = `${Math.max(100,Math.min(bounds.width * .45,savedWidth))}px`;
        fullscreenClock.style.height = `${Math.max(42,Math.min(bounds.height * .2,savedHeight))}px`;
      }
    }
  }
  const savedPosition = localStorage.getItem(`${fullscreenClockPositionStoragePrefix}${currentRoomCode}`);
  if (savedPosition) {
    const [xRatio,yRatio] = savedPosition.split(',').map(Number);
    if (Number.isFinite(xRatio) && Number.isFinite(yRatio)) {
      const clockBounds = fullscreenClock.getBoundingClientRect();
      const maxLeft = Math.max(0,bounds.width - clockBounds.width);
      const maxTop = Math.max(0,bounds.height - clockBounds.height);
      fullscreenClock.style.left = `${Math.max(0,Math.min(maxLeft,xRatio * bounds.width))}px`;
      fullscreenClock.style.top = `${Math.max(0,Math.min(maxTop,yRatio * bounds.height))}px`;
    }
  }
  updateFullscreenClockSize();
}

function saveFullscreenClockGeometry() {
  if (!currentRoomCode || fullscreenClock.hidden || !isVideoFullscreen()) return;
  const videoBounds = videoWrap.getBoundingClientRect();
  const clockBounds = fullscreenClock.getBoundingClientRect();
  if (!videoBounds.width || !videoBounds.height) return;
  localStorage.setItem(
    `${fullscreenClockPositionStoragePrefix}${currentRoomCode}`,
    `${(clockBounds.left - videoBounds.left) / videoBounds.width},${(clockBounds.top - videoBounds.top) / videoBounds.height}`
  );
  localStorage.setItem(
    `${fullscreenClockSizeStoragePrefix}${currentRoomCode}`,
    `${clockBounds.width / videoBounds.width},${clockBounds.height / videoBounds.height}`
  );
}

function updateFullscreenClockSize() {
  const { width,height } = fullscreenClock.getBoundingClientRect();
  const fontSize = Math.max(12,Math.min(96,(width - 8) / 2.8,(height - 4) * .92));
  fullscreenClock.style.fontSize = `${fontSize}px`;
}

function applyFullscreenClockVisible(enabled) {
  fullscreenClockVisible = enabled;
  fullscreenClockToggle.checked = enabled;
  const visible = enabled && isVideoFullscreen();
  fullscreenClock.hidden = !visible;
  if (visible) {
    resetFullscreenClockGeometry();
    restoreFullscreenClockGeometry();
    updateFullscreenClock();
    if (!fullscreenClockTimer) fullscreenClockTimer = setInterval(updateFullscreenClock,15000);
  } else {
    clearInterval(fullscreenClockTimer);
    fullscreenClockTimer = null;
  }
}

async function saveFullscreenClockPreference(enabled,previousValue = fullscreenClockVisible) {
  if (!currentUser) {
    applyFullscreenClockVisible(previousValue);
    toast('Đăng nhập để lưu cài đặt đồng hồ.');
    return;
  }
  const uid = currentUser.uid;
  const request = ++fullscreenClockPreferenceSaveRequest;
  try {
    await set(ref(database,`users/${uid}/settings/fullscreenClockVisible`),enabled);
    if (request === fullscreenClockPreferenceSaveRequest && currentUser?.uid === uid) {
      currentProfile = {
        ...currentProfile,
        settings:{ ...currentProfile.settings,fullscreenClockVisible:enabled }
      };
    }
  } catch (error) {
    console.error(error);
    if (request === fullscreenClockPreferenceSaveRequest && currentUser?.uid === uid) {
      applyFullscreenClockVisible(currentProfile?.settings?.fullscreenClockVisible === true || previousValue);
      toast('Không thể lưu cài đặt đồng hồ.');
    }
  }
}

fullscreenClockToggle.addEventListener('change',() => {
  const previousValue = fullscreenClockVisible;
  const enabled = fullscreenClockToggle.checked;
  applyFullscreenClockVisible(enabled);
  saveFullscreenClockPreference(enabled,previousValue);
});

fullscreenClock.querySelector('.fullscreen-clock-drag-handle').addEventListener('pointerdown',event => {
  if (!isVideoFullscreen() || event.button !== 0) return;
  const videoBounds = videoWrap.getBoundingClientRect();
  const clockBounds = fullscreenClock.getBoundingClientRect();
  fullscreenClockDrag = {
    pointerId:event.pointerId,
    startX:event.clientX,
    startY:event.clientY,
    left:clockBounds.left - videoBounds.left,
    top:clockBounds.top - videoBounds.top
  };
  event.currentTarget.setPointerCapture(event.pointerId);
});

fullscreenClock.addEventListener('pointermove',event => {
  if (!fullscreenClockDrag || event.pointerId !== fullscreenClockDrag.pointerId) return;
  const videoBounds = videoWrap.getBoundingClientRect();
  const clockBounds = fullscreenClock.getBoundingClientRect();
  const maxLeft = Math.max(0,videoBounds.width - clockBounds.width);
  const maxTop = Math.max(0,videoBounds.height - clockBounds.height);
  const left = Math.max(0,Math.min(maxLeft,fullscreenClockDrag.left + event.clientX - fullscreenClockDrag.startX));
  const top = Math.max(0,Math.min(maxTop,fullscreenClockDrag.top + event.clientY - fullscreenClockDrag.startY));
  fullscreenClock.style.left = `${left}px`;
  fullscreenClock.style.top = `${top}px`;
  saveFullscreenClockGeometry();
});

function finishFullscreenClockDrag(event) {
  if (!fullscreenClockDrag || event.pointerId !== fullscreenClockDrag.pointerId) return;
  fullscreenClockDrag = null;
  saveFullscreenClockGeometry();
}

fullscreenClock.addEventListener('pointerup',finishFullscreenClockDrag);
fullscreenClock.addEventListener('pointercancel',finishFullscreenClockDrag);
window.addEventListener('resize',() => {
  if (!fullscreenClockVisible || fullscreenClock.hidden || !isVideoFullscreen()) return;
  resetFullscreenClockGeometry();
  restoreFullscreenClockGeometry();
});

if ('ResizeObserver' in window) {
  const fullscreenClockResizeObserver = new ResizeObserver(() => {
    if (fullscreenClock.hidden || !isVideoFullscreen()) return;
    updateFullscreenClockSize();
    const videoBounds = videoWrap.getBoundingClientRect();
    const clockBounds = fullscreenClock.getBoundingClientRect();
    const left = Math.max(0,Math.min(videoBounds.width - clockBounds.width,clockBounds.left - videoBounds.left));
    const top = Math.max(0,Math.min(videoBounds.height - clockBounds.height,clockBounds.top - videoBounds.top));
    fullscreenClock.style.left = `${left}px`;
    fullscreenClock.style.top = `${top}px`;
    saveFullscreenClockGeometry();
  });
  fullscreenClockResizeObserver.observe(fullscreenClock);
}

if ('ResizeObserver' in window) {
  const fullscreenMiniChatResizeObserver = new ResizeObserver(() => {
    if (!fullscreenChatAlwaysVisible || fullscreenMiniChat.hidden || !isVideoFullscreen()) return;
    if (fullscreenMessagesPositionRestored) {
      const { bounds,popupBounds,maxLeft,maxTop } = getFullscreenMessagesPosition();
      const left = Math.max(0,Math.min(maxLeft,popupBounds.left - bounds.left));
      const top = Math.max(0,Math.min(maxTop,popupBounds.top - bounds.top));
      if (left !== popupBounds.left - bounds.left || top !== popupBounds.top - bounds.top) {
        setFullscreenMessagesPosition(left,top);
        saveFullscreenMessagesPosition();
      }
    }
    saveFullscreenMiniChatSize();
  });
  fullscreenMiniChatResizeObserver.observe(fullscreenMiniChat);
}

function setLightsOff(isOff) {
  lightsDimmer.hidden = !isOff;
  videoWrap.classList.toggle('lights-focus',isOff);
  roomSidebar.classList.toggle('lights-focus',isOff);
  roomHeader.classList.toggle('lights-dim',isOff);
  lightsToggle.textContent = isOff ? '☀' : '💡';
  lightsToggle.title = isOff ? 'Bật đèn' : 'Tắt đèn';
  lightsToggle.setAttribute('aria-label',lightsToggle.title);
  lightsToggle.setAttribute('aria-pressed',String(isOff));
}

lightsToggle.onclick = () => setLightsOff(lightsDimmer.hidden);
lightsDimmer.onclick = () => setLightsOff(false);

function isVideoFullscreen() {
  return document.fullscreenElement === videoWrap || document.webkitFullscreenElement === videoWrap;
}

function resetFullscreenMessagesPosition() {
  fullscreenMessagesPositionRestored = false;
  fullscreenMessagesDrag = null;
  fullscreenMessages.style.removeProperty('left');
  fullscreenMessages.style.removeProperty('top');
  fullscreenMessages.style.removeProperty('right');
  fullscreenMessages.style.removeProperty('transform');
}

function getFullscreenMessagesPosition() {
  const bounds = videoWrap.getBoundingClientRect();
  const popupBounds = fullscreenMessages.getBoundingClientRect();
  return {
    bounds,
    popupBounds,
    maxLeft:Math.max(0,bounds.width - popupBounds.width),
    maxTop:Math.max(0,bounds.height - popupBounds.height)
  };
}

function setFullscreenMessagesPosition(left,top) {
  const { maxLeft,maxTop } = getFullscreenMessagesPosition();
  const clampedLeft = Math.max(0,Math.min(maxLeft,left));
  const clampedTop = Math.max(0,Math.min(maxTop,top));
  fullscreenMessages.style.left = `${clampedLeft}px`;
  fullscreenMessages.style.top = `${clampedTop}px`;
  fullscreenMessages.style.right = 'auto';
  fullscreenMessages.style.transform = 'none';
  fullscreenMessagesPositionRestored = true;
}

function restoreFullscreenMessagesPosition() {
  if (fullscreenMessagesPositionRestored || !currentRoomCode) return;
  fullscreenMessagesPositionRestored = true;
  const savedPosition = localStorage.getItem(`${fullscreenMessagesPositionStoragePrefix}${currentRoomCode}`);
  if (!savedPosition) return;
  const [xRatio,yRatio] = savedPosition.split(',').map(Number);
  if (!Number.isFinite(xRatio) || !Number.isFinite(yRatio)) return;
  const { maxLeft,maxTop } = getFullscreenMessagesPosition();
  setFullscreenMessagesPosition(xRatio * maxLeft,yRatio * maxTop);
}

function applyFullscreenChatAlwaysVisible(enabled) {
  fullscreenChatAlwaysVisible = enabled;
  fullscreenChatAlwaysVisibleToggle.checked = enabled;
  const isFullscreen = isVideoFullscreen();
  fullscreenMiniChat.hidden = !enabled || !isFullscreen;
  fullscreenMessages.classList.toggle('always-visible',enabled && isFullscreen);
  if (enabled && isFullscreen) {
    clearFullscreenMessageCards();
    restoreFullscreenMiniChatSize();
    renderFullscreenMiniChatMessages();
    restoreFullscreenMessagesPosition();
  } else {
    fullscreenMiniChat.style.removeProperty('width');
    fullscreenMiniChat.style.removeProperty('height');
  }
}

async function saveFullscreenChatPreference(enabled,previousValue = fullscreenChatAlwaysVisible) {
  if (!currentUser) {
    applyFullscreenChatAlwaysVisible(previousValue);
    toast('Đăng nhập để lưu cài đặt chat.');
    return;
  }
  const uid = currentUser.uid;
  const request = ++fullscreenChatPreferenceSaveRequest;
  try {
    await set(ref(database,`users/${uid}/settings/fullscreenChatAlwaysVisible`),enabled);
    localStorage.removeItem(fullscreenChatAlwaysVisibleKey);
    if (request === fullscreenChatPreferenceSaveRequest && currentUser?.uid === uid) {
      currentProfile = {
        ...currentProfile,
        settings:{ ...currentProfile.settings,fullscreenChatAlwaysVisible:enabled }
      };
    }
  } catch (error) {
    console.error(error);
    if (request === fullscreenChatPreferenceSaveRequest && currentUser?.uid === uid) {
      const savedValue = currentProfile?.settings?.fullscreenChatAlwaysVisible;
      applyFullscreenChatAlwaysVisible(typeof savedValue === 'boolean' ? savedValue : previousValue);
      toast('Không thể lưu cài đặt chat.');
    }
  }
}

fullscreenChatAlwaysVisibleToggle.addEventListener('change',() => {
  const previousValue = fullscreenChatAlwaysVisible;
  const enabled = fullscreenChatAlwaysVisibleToggle.checked;
  applyFullscreenChatAlwaysVisible(enabled);
  saveFullscreenChatPreference(enabled,previousValue);
});
applyFullscreenChatAlwaysVisible(fullscreenChatAlwaysVisible);

async function sendFullscreenMiniChat() {
  await sendChat(fullscreenMiniChatInput);
}

document.getElementById('fullscreen-mini-chat-send').onclick = sendFullscreenMiniChat;
document.getElementById('fullscreen-mini-chat-reply-close').onclick = () => setReplyDraft(null,false);
fullscreenMiniChatInput.addEventListener('keydown',event => {
  if (event.key === 'Enter') sendFullscreenMiniChat();
});
fullscreenMiniChatInput.addEventListener('input',() => markTyping(fullscreenMiniChatInput.value));
fullscreenMiniChatInput.addEventListener('blur',() => stopTyping());

function markTyping(value) {
  if (!currentRoomCode || !currentUser || !value.trim()) {
    stopTyping();
    return;
  }
  const now = Date.now();
  if (!typingActive || now - typingLastWrite >= 2500) {
    typingActive = true;
    typingLastWrite = now;
    const ownTypingRef = ref(database, `rooms/${currentRoomCode}/typing/${currentUser.uid}`);
    onDisconnect(ownTypingRef).remove();
    set(ownTypingRef,{ name:currentProfile.displayName,updatedAt:serverTimestamp() }).catch(error => {
      console.error(error);
    });
  }
  clearTimeout(typingStopTimer);
  typingStopTimer = setTimeout(stopTyping,3000);
}

function stopTyping(removeRemote = true) {
  clearTimeout(typingStopTimer);
  clearTimeout(typingRefreshTimer);
  if (!typingActive) return;
  typingActive = false;
  typingLastWrite = 0;
  if (removeRemote) removeTypingIndicatorRemote();
}

function removeTypingIndicatorRemote() {
  if (!currentRoomCode || !currentUser) return;
  remove(ref(database, `rooms/${currentRoomCode}/typing/${currentUser.uid}`)).catch(error => console.error(error));
}

function renderTypingIndicators() {
  const normal = document.getElementById('chat-typing-indicator');
  const fullscreen = document.getElementById('fullscreen-typing-indicator');
  const names = [];
  const now = Date.now();
  if (typingSnapshot) {
    typingSnapshot.forEach(child => {
      if (!currentUser || child.key === currentUser.uid) return;
      const typing = child.val();
      const updatedAt = Number(typing?.updatedAt);
      if (!Number.isFinite(updatedAt) || now - updatedAt > 5000) return;
      names.push(typing.name || 'Người xem');
    });
  }
  let text = '';
  if (names.length === 1) text = currentLanguage === 'en' ? `${names[0]} is typing...` : `${names[0]} đang nhập tin...`;
  else if (names.length === 2) text = currentLanguage === 'en' ? `${names[0]} and ${names[1]} are typing...` : `${names[0]} và ${names[1]} đang nhập tin...`;
  else if (names.length > 2) text = currentLanguage === 'en' ? `${names.length} people are typing...` : `${names.length} người đang nhập tin...`;
  [normal,fullscreen].forEach(indicator => {
    if (!indicator) return;
    indicator.textContent = text;
    indicator.hidden = !text;
  });
}

function saveFullscreenMessagesPosition() {
  if (!currentRoomCode) return;
  const { bounds,popupBounds,maxLeft,maxTop } = getFullscreenMessagesPosition();
  const xRatio = maxLeft ? (popupBounds.left - bounds.left) / maxLeft : 0;
  const yRatio = maxTop ? (popupBounds.top - bounds.top) / maxTop : 0;
  localStorage.setItem(
    `${fullscreenMessagesPositionStoragePrefix}${currentRoomCode}`,
    `${Math.max(0,Math.min(1,xRatio))},${Math.max(0,Math.min(1,yRatio))}`
  );
}

fullscreenMessages.addEventListener('pointerdown',event => {
  const dragTarget = event.target.closest('.fullscreen-message,.fullscreen-mini-chat-drag-handle');
  if (!isVideoFullscreen() || !dragTarget || event.button !== 0 || event.target.closest('button,input')) return;
  const { bounds,popupBounds } = getFullscreenMessagesPosition();
  fullscreenMessagesDrag = {
    pointerId:event.pointerId,
    startX:event.clientX,
    startY:event.clientY,
    left:popupBounds.left - bounds.left,
    top:popupBounds.top - bounds.top,
    moved:false
  };
  dragTarget.setPointerCapture(event.pointerId);
});

document.addEventListener('pointermove',event => {
  if (!fullscreenMessagesDrag || event.pointerId !== fullscreenMessagesDrag.pointerId) return;
  const deltaX = event.clientX - fullscreenMessagesDrag.startX;
  const deltaY = event.clientY - fullscreenMessagesDrag.startY;
  if (!fullscreenMessagesDrag.moved && Math.hypot(deltaX,deltaY) < 4) return;
  fullscreenMessagesDrag.moved = true;
  fullscreenMessages.querySelectorAll('.fullscreen-message').forEach(card => {
    clearTimeout(card.hideTimer);
    clearTimeout(card.removeTimer);
  });
  setFullscreenMessagesPosition(fullscreenMessagesDrag.left + deltaX,fullscreenMessagesDrag.top + deltaY);
  saveFullscreenMessagesPosition();
});

function finishFullscreenMessagesDrag(event) {
  if (!fullscreenMessagesDrag || event.pointerId !== fullscreenMessagesDrag.pointerId) return;
  const moved = fullscreenMessagesDrag.moved;
  fullscreenMessagesDrag = null;
  if (!moved) return;
  saveFullscreenMessagesPosition();
  fullscreenMessages.querySelectorAll('.fullscreen-message').forEach(scheduleFullscreenMessageRemoval);
}

document.addEventListener('pointerup',finishFullscreenMessagesDrag);
document.addEventListener('pointercancel',finishFullscreenMessagesDrag);
window.addEventListener('resize',() => {
  if (!isVideoFullscreen() || !fullscreenMessagesPositionRestored || fullscreenMessagesDrag || !currentRoomCode) return;
  const savedPosition = localStorage.getItem(`${fullscreenMessagesPositionStoragePrefix}${currentRoomCode}`);
  if (!savedPosition) return;
  const [xRatio,yRatio] = savedPosition.split(',').map(Number);
  if (!Number.isFinite(xRatio) || !Number.isFinite(yRatio)) return;
  const { maxLeft,maxTop } = getFullscreenMessagesPosition();
  setFullscreenMessagesPosition(xRatio * maxLeft,yRatio * maxTop);
});

function showFullscreenControls() {
  if (!isVideoFullscreen()) return;
  videoWrap.classList.add('fullscreen-controls-visible');
  clearTimeout(fullscreenControlsTimer);
  fullscreenControlsTimer = setTimeout(() => {
    videoWrap.classList.remove('fullscreen-controls-visible');
  },3000);
}

function handleFullscreenActivity(event) {
  if (!isVideoFullscreen()) return;
  if (event.type === 'keydown') return showFullscreenControls();
  const pointer = event.touches?.[0] || event;
  const bounds = videoWrap.getBoundingClientRect();
  const isInsideVideo = pointer.clientX >= bounds.left && pointer.clientX <= bounds.right &&
    pointer.clientY >= bounds.top && pointer.clientY <= bounds.bottom;
  if (isInsideVideo) showFullscreenControls();
}

function updateFullscreenToggle() {
  const isFullscreen = isVideoFullscreen();
  if (!isFullscreen) unlockFullscreenOrientation();
  videoWrap.classList.toggle('is-fullscreen',isFullscreen);
  applyFullscreenClockVisible(fullscreenClockVisible);
  fullscreenMiniChat.hidden = !fullscreenChatAlwaysVisible || !isFullscreen;
  fullscreenMessages.classList.toggle('always-visible',fullscreenChatAlwaysVisible && isFullscreen);
  if (isFullscreen) {
    resetFullscreenMessagesPosition();
    if (fullscreenChatAlwaysVisible) {
      restoreFullscreenMiniChatSize();
      renderFullscreenMiniChatMessages();
      restoreFullscreenMessagesPosition();
    }
    showFullscreenControls();
  }
  else {
    clearTimeout(fullscreenControlsTimer);
    videoWrap.classList.remove('fullscreen-controls-visible');
    fullscreenMiniChat.style.removeProperty('width');
    fullscreenMiniChat.style.removeProperty('height');
    const fullscreenReplyInput = videoWrap.querySelector('.fullscreen-inline-reply-input');
    if (fullscreenReplyInput) document.getElementById('chat-input').value = fullscreenReplyInput.value;
    if (fullscreenMiniChatInput.value && !document.getElementById('chat-input').value) {
      document.getElementById('chat-input').value = fullscreenMiniChatInput.value;
      fullscreenMiniChatInput.value = '';
    }
  }
  fullscreenToggle.textContent = isFullscreen ? '×' : '⛶';
  fullscreenToggle.title = isFullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình';
  fullscreenToggle.setAttribute('aria-label',fullscreenToggle.title);
  if (!isFullscreen) {
    clearFullscreenMessageCards();
    videoWrap.querySelectorAll('.fullscreen-reaction').forEach(element => element.remove());
  }
}

// When a phone or tablet has a portrait rotation lock enabled, entering
// fullscreen does not rotate the screen automatically, so we must explicitly
// lock the orientation to landscape using the Screen Orientation API
// (like YouTube). No device-type check here: tablets with a keyboard/trackpad
// cover may report a hover-capable pointer, and browsers that do not support
// the lock simply reject it, which is caught below.
async function lockFullscreenOrientation() {
  try {
    // Chrome Android requires being in fullscreen for the lock to succeed;
    // iOS does not support lock, so errors are ignored and fullscreen still works.
    await screen.orientation?.lock?.('landscape');
  } catch (error) {
    // Device/browser does not allow locking orientation — fullscreen still works
    // in the current orientation.
  }
}

function unlockFullscreenOrientation() {
  try {
    screen.orientation?.unlock?.();
  } catch (error) {
    // Ignore — browser does not support it.
  }
}

fullscreenToggle.onclick = async () => {
  try {
    if (isVideoFullscreen()) {
      unlockFullscreenOrientation();
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      return;
    }
    if (videoWrap.requestFullscreen) await videoWrap.requestFullscreen();
    else if (videoWrap.webkitRequestFullscreen) videoWrap.webkitRequestFullscreen();
    else return toast('Trình duyệt không hỗ trợ toàn màn hình.');
    // Must be called after requestFullscreen succeeds, otherwise Chrome Android rejects the lock.
    await lockFullscreenOrientation();
  } catch (error) {
    console.error(error);
    toast('Không thể mở toàn màn hình.');
  }
};

document.addEventListener('fullscreenchange',updateFullscreenToggle);
document.addEventListener('webkitfullscreenchange',updateFullscreenToggle);
// Some tablets only accept the orientation lock once the fullscreenchange
// event has actually fired, so retry the lock when fullscreen becomes active.
// On desktop the lock is rejected and silently ignored.
document.addEventListener('fullscreenchange',() => {
  if (isVideoFullscreen()) lockFullscreenOrientation();
});
document.addEventListener('pointermove',handleFullscreenActivity);
document.addEventListener('pointerdown',handleFullscreenActivity);
document.addEventListener('touchstart',handleFullscreenActivity,{passive:true});
document.addEventListener('keydown',handleFullscreenActivity);

function hashColor(name) {
  let hash = 0;
  for (let index = 0; index < (name || '').length; index++) hash = (hash * 31 + name.charCodeAt(index)) >>> 0;
  return colors[hash % colors.length];
}

function escapeHtml(value) {
  const element = document.createElement('div');
  element.textContent = value;
  return element.innerHTML;
}

function toast(message) {
  const element = document.getElementById('toast');
  element.textContent = translatePhrase(message);
  element.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => element.classList.remove('show'),1800);
}

document.querySelectorAll('[data-sidebar-tab]').forEach(button => {
  button.onclick = () => {
    document.querySelectorAll('[data-sidebar-tab]').forEach(tab => tab.classList.toggle('active',tab === button));
    document.getElementById('chat-panel').hidden = button.dataset.sidebarTab !== 'chat';
    document.getElementById('playlists-panel').hidden = button.dataset.sidebarTab !== 'playlists';
    document.getElementById('history-panel').hidden = button.dataset.sidebarTab !== 'history';
  };
});

// mobile: collapse the video area + room head to free space for chat
const mobileSpaceToggle = document.getElementById('mobile-space-toggle');
if (mobileSpaceToggle) {
  if (localStorage.getItem('w2g_video_collapsed') === '1') document.body.classList.add('video-collapsed');
  const syncMobileToggle = () => {
    const collapsed = document.body.classList.contains('video-collapsed');
    mobileSpaceToggle.textContent = collapsed ? '▼' : '▲';
    mobileSpaceToggle.title = collapsed ? 'Mở rộng khu vực video' : 'Thu gọn khu vực video để có thêm chỗ chat';
  };
  syncMobileToggle();
  mobileSpaceToggle.onclick = () => {
    document.body.classList.toggle('video-collapsed');
    localStorage.setItem('w2g_video_collapsed',document.body.classList.contains('video-collapsed') ? '1' : '0');
    syncMobileToggle();
  };
}

function canEditRoomContent() {
  return currentProfile?.role === 'admin' || (currentProfile?.role !== 'moderator' && currentRoomMeta?.creatorUid === currentUser?.uid);
}

function playlistClientId(visibility,id,legacy = false) {
  return `${legacy ? 'legacy' : visibility}:${id}`;
}

function renderPlaylists(snapshot,isRoomOwner = false) {
  const currentItemKey = activePlaylistIndex >= 0
    ? getPlaylistItems()[activePlaylistIndex]?.itemKey
    : null;
  const data = snapshot.val() || {};
  const roomPlaylistPath = `rooms/${currentRoomCode}/playlists`;
  playlists = {};
  playlistPaths = {};
  playlistSourceIds = {};
  const addPlaylist = (id,playlist,visibility,storagePath,legacy = false) => {
    const clientId = playlistClientId(visibility,id,legacy);
    playlists[clientId] = { ...playlist,visibility };
    playlistPaths[clientId] = `${roomPlaylistPath}/${storagePath}`;
    playlistSourceIds[clientId] = id;
  };
  if (isRoomOwner) {
    Object.entries(data.public || {}).forEach(([id,playlist]) => {
      addPlaylist(id,playlist,'public',`public/${id}`);
    });
    Object.entries(data.private?.[currentUser.uid] || {}).forEach(([id,playlist]) => {
      addPlaylist(id,playlist,'private',`private/${currentUser.uid}/${id}`);
    });
    Object.entries(data).forEach(([id,playlist]) => {
      if (id !== 'public' && id !== 'private') addPlaylist(id,playlist,'private',id,true);
    });
  } else {
    Object.entries(data).forEach(([id,playlist]) => {
      addPlaylist(id,playlist,'public',`public/${id}`);
    });
  }
  const select = document.getElementById('playlist-select');
  const mediaSelect = document.getElementById('media-playlist');
  const canEdit = canEditRoomContent();
  const ids = Object.keys(playlists);
  if (!activePlaylistId || !playlists[activePlaylistId]) activePlaylistId = ids[0] || '';
  if (currentItemKey && playlists[activePlaylistId]) {
    activePlaylistIndex = getPlaylistItems().findIndex(item => item.itemKey === currentItemKey);
  }

  select.innerHTML = ids.length
    ? ids.map(id => `<option value="${escapeHtml(id)}">${escapeHtml(playlists[id].name || 'Playlist')}</option>`).join('')
    : '<option value="">Chưa có playlist</option>';
  mediaSelect.innerHTML = '<option value="">Không thêm</option>' + (canEdit ? ids.map(id => `<option value="${escapeHtml(id)}">${escapeHtml(playlists[id].name || 'Playlist')}</option>`).join('') : '');
  mediaSelect.parentElement.hidden = !canEdit;
  const addOnlyButton = document.getElementById('add-playlist-only');
  addOnlyButton.hidden = !canEdit;
  addOnlyButton.disabled = !canEdit || !mediaSelect.value;
  if (activePlaylistId) select.value = activePlaylistId;

  document.getElementById('create-playlist-button').hidden = !canEdit;
  document.getElementById('playlist-settings-button').hidden = !canEdit || !activePlaylistId;

  renderPlaylistItems();
}

function renderPlaylistItems() {
  const list = document.getElementById('playlist-list');
  const search = document.getElementById('playlist-search').value.trim().toLowerCase();
  const playlist = activePlaylistId ? playlists[activePlaylistId] : null;
  if (!playlist) {
    const shuffleButton = document.getElementById('playlist-shuffle-button');
    shuffleButton.classList.remove('primary');
    shuffleButton.setAttribute('aria-pressed','false');
    list.innerHTML = '<div class="playlist-empty">Chưa có playlist nào.</div>';
    return;
  }
  playlistShuffle = !!playlist.shuffle;
  const shuffleButton = document.getElementById('playlist-shuffle-button');
  shuffleButton.classList.toggle('primary',playlistShuffle);
  shuffleButton.setAttribute('aria-pressed',String(playlistShuffle));

  const items = getOrderedPlaylistItems(playlist);
  const visibleItems = items.filter(item => (item.title || item.url || '').toLowerCase().includes(search));
  if (!visibleItems.length) {
    list.innerHTML = '<div class="playlist-empty">Không có video phù hợp.</div>';
    return;
  }

  const canEdit = canEditRoomContent();
  list.innerHTML = visibleItems.map(item => {
    const thumb = item.type === 'youtube'
      ? `<img class="playlist-thumb" src="https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/mqdefault.jpg" alt="">`
      : '<div class="playlist-thumb">HLS</div>';
    return `<div class="playlist-item" data-item-key="${escapeHtml(item.itemKey)}">
      ${thumb}
      <button class="playlist-info playlist-play-item" data-item-key="${escapeHtml(item.itemKey)}" type="button" style="border:0;background:transparent;color:inherit;padding:0;text-align:left">
        <div class="playlist-title">${escapeHtml(item.title || 'Video')}</div>
        <div class="playlist-url">${escapeHtml(item.url || '')}</div>
      </button>
      <div class="playlist-item-actions"><button class="playlist-item-btn playlist-play-button" data-item-key="${escapeHtml(item.itemKey)}" type="button" title="Phát video" aria-label="Phát video">▶</button>${canEdit ? `<button class="playlist-item-btn playlist-rename-item" data-item-key="${escapeHtml(item.itemKey)}" type="button" title="Sửa tên video" aria-label="Sửa tên video">✎</button><button class="playlist-item-btn playlist-remove-item" data-item-key="${escapeHtml(item.itemKey)}" type="button" title="Xoá khỏi playlist" aria-label="Xoá khỏi playlist">×</button>` : ''}</div>
    </div>`;
  }).join('');

  list.querySelectorAll('.playlist-play-item,.playlist-play-button').forEach(button => button.onclick = () => playPlaylistItem(activePlaylistId,button.dataset.itemKey));
  list.querySelectorAll('.playlist-rename-item').forEach(button => button.onclick = () => openRenamePlaylistItem(activePlaylistId,button.dataset.itemKey));
  list.querySelectorAll('.playlist-remove-item').forEach(button => button.onclick = () => removeItemFromPlaylist(activePlaylistId,button.dataset.itemKey));
}

async function addItemToPlaylist(playlistId,media,url) {
  if (!playlistId || !playlists[playlistId] || !playlistPaths[playlistId]) {
    throw new Error('Playlist is not available.');
  }
  const itemRef = push(ref(database, `${playlistPaths[playlistId]}/items`));
  await set(itemRef,{ ...media,url,title:media.title || 'Video',addedAt:serverTimestamp() });
}

async function removeItemFromPlaylist(playlistId,itemId) {
  if (!canEditRoomContent()) return toast('Chỉ trưởng phòng hoặc admin mới sửa playlist.');
  if (!playlistPaths[playlistId]) return;
  try {
    await remove(ref(database, `${playlistPaths[playlistId]}/items/${itemId}`));
  } catch (error) {
    console.error(error);
    toast('Không thể xoá video khỏi playlist.');
  }
}

async function playPlaylistItem(playlistId,itemId) {
  const playlist = playlists[playlistId];
  const items = getOrderedPlaylistItems(playlist);
  const index = items.findIndex(item => item.itemKey === itemId);
  if (index < 0) return;
  activePlaylistId = playlistId;
  activePlaylistIndex = index;
  playlistFailedItemKeys.clear();
  playPlaylistMedia(items[index]);
}

function getPlaylistItems() {
  const playlist = activePlaylistId ? playlists[activePlaylistId] : null;
  return getOrderedPlaylistItems(playlist);
}

function getOrderedPlaylistItems(playlist) {
  const items = Object.entries(playlist?.items || {}).map(([itemKey,item]) => ({ ...item,itemKey }));
  if (!playlist?.shuffle) return items;
  const orderedKeys = Array.isArray(playlist.shuffleOrder)
    ? playlist.shuffleOrder
    : Object.values(playlist.shuffleOrder || {});
  const itemByKey = new Map(items.map(item => [item.itemKey,item]));
  const ordered = orderedKeys.map(itemKey => itemByKey.get(itemKey)).filter(Boolean);
  const orderedKeysSet = new Set(ordered.map(item => item.itemKey));
  return [...ordered,...items.filter(item => !orderedKeysSet.has(item.itemKey))];
}

async function playPlaylistNext(skipCurrent = false) {
  if (!activePlaylistId || !playlists[activePlaylistId]) return;
  const items = getPlaylistItems();
  if (!items.length) return toast('Playlist này chưa có video.');
  let nextIndex;
  const availableItems = items.filter(item => !playlistFailedItemKeys.has(item.itemKey));
  if (!availableItems.length) {
    playlistAutoPlay = false;
    return toast('Không thể phát video nào trong playlist.');
  }
  const startIndex = skipCurrent
    ? (activePlaylistIndex >= 0 ? activePlaylistIndex + 1 : 0)
    : (activePlaylistIndex >= 0 ? activePlaylistIndex : 0);
  nextIndex = -1;
  for (let offset = 0; offset < items.length; offset++) {
    const index = (startIndex + offset) % items.length;
    if (!playlistFailedItemKeys.has(items[index].itemKey)) {
      nextIndex = index;
      break;
    }
  }
  if (nextIndex < 0) {
    playlistAutoPlay = false;
    return toast('Không thể phát video nào trong playlist.');
  }
  activePlaylistIndex = nextIndex;
  playPlaylistMedia(items[nextIndex]);
}

function playPlaylistMedia(media) {
  playlistAutoPlay = true;
  if (media.type === 'youtube' && !window.ytReady) window.pendingYouTubeAutoplay = true;
  loadMedia(media,true);
  if (media.type === 'youtube') {
    if (window.ytReady && window.ytPlayer) window.ytPlayer.loadVideoById(media.id);
    return;
  }
  const playRequest = document.getElementById('hls-video').play();
  if (playRequest && typeof playRequest.catch === 'function') {
    playRequest.catch(error => {
      console.error(error);
      toast('Không thể tự phát video trong playlist.');
    });
  }
}

function skipFailedPlaylistItem() {
  if (!playlistAutoPlay || activePlaylistIndex < 0) return;
  const item = getPlaylistItems()[activePlaylistIndex];
  if (item) playlistFailedItemKeys.add(item.itemKey);
  playPlaylistNext(true);
}

function setHistory(media) {
  if (!media) return;
  historyItems = [media,...historyItems.filter(item => item.id !== media.id || item.url !== media.url)].slice(0,30);
  const list = document.getElementById('history-list');
  list.innerHTML = historyItems.map((item,index) => `<button class="history-item" data-history-index="${index}"><div class="history-title">${escapeHtml(item.title || 'Video')}</div><div class="history-time">${item.type === 'youtube' ? 'YouTube' : 'Luồng trực tiếp'}</div></button>`).join('');
  list.querySelectorAll('.history-item').forEach(button => button.onclick = () => {
    const item = historyItems[Number(button.dataset.historyIndex)];
    if (item) loadMedia(item,true);
  });
}

document.getElementById('playlist-select').onchange = event => {
  activePlaylistId = event.target.value;
  activePlaylistIndex = -1;
  renderPlaylistItems();
  document.getElementById('playlist-settings-button').hidden = !canEditRoomContent() || !activePlaylistId;
};
document.getElementById('playlist-search').oninput = renderPlaylistItems;

const playlistModal = document.getElementById('playlist-modal');
const playlistVisibilitySelect = document.getElementById('playlist-visibility');
const privatePlaylistOption = playlistVisibilitySelect.querySelector('option[value="private"]');

function canManagePrivatePlaylists() {
  return currentRoomMeta?.creatorUid === currentUser?.uid;
}

function playlistCollectionPath(visibility) {
  const root = `rooms/${currentRoomCode}/playlists`;
  return visibility === 'public' ? `${root}/public` : `${root}/private/${currentUser.uid}`;
}

function closePlaylistModal() {
  playlistModal.classList.remove('open');
}

document.getElementById('create-playlist-button').onclick = () => {
  if (!canEditRoomContent()) return toast('Chỉ trưởng phòng hoặc admin mới tạo playlist.');
  document.getElementById('playlist-modal-title').textContent = 'Tạo playlist';
  document.getElementById('playlist-name').value = '';
  document.getElementById('playlist-name-label').textContent = translatePhrase('Tên playlist');
  privatePlaylistOption.hidden = !canManagePrivatePlaylists();
  playlistVisibilitySelect.value = canManagePrivatePlaylists() ? 'private' : 'public';
  document.getElementById('playlist-visibility-field').hidden = false;
  document.getElementById('playlist-item-url-field').hidden = true;
  document.getElementById('playlist-delete').hidden = true;
  playlistModal.dataset.mode = 'create';
  playlistModal.classList.add('open');
  document.getElementById('playlist-name').focus();
};

document.getElementById('playlist-settings-button').onclick = () => {
  if (!canEditRoomContent() || !activePlaylistId) return;
  document.getElementById('playlist-modal-title').textContent = 'Sửa playlist';
  document.getElementById('playlist-name-label').textContent = translatePhrase('Tên playlist');
  document.getElementById('playlist-name').value = playlists[activePlaylistId]?.name || '';
  privatePlaylistOption.hidden = !canManagePrivatePlaylists();
  playlistVisibilitySelect.value = playlists[activePlaylistId]?.visibility || 'private';
  document.getElementById('playlist-visibility-field').hidden = !canManagePrivatePlaylists();
  document.getElementById('playlist-item-url-field').hidden = true;
  document.getElementById('playlist-delete').hidden = false;
  playlistModal.dataset.mode = 'edit';
  playlistModal.classList.add('open');
  document.getElementById('playlist-name').focus();
};

function openRenamePlaylistItem(playlistId,itemId) {
  if (!canEditRoomContent()) return toast('Chỉ trưởng phòng hoặc admin mới sửa playlist.');
  const item = playlists[playlistId]?.items?.[itemId];
  if (!item) return;
  document.getElementById('playlist-modal-title').textContent = translatePhrase('Sửa video');
  document.getElementById('playlist-name-label').textContent = translatePhrase('Tên video');
  document.getElementById('playlist-name').value = item.title || 'Video';
  const urlField = document.getElementById('playlist-item-url-field');
  const urlInput = document.getElementById('playlist-item-url');
  urlField.hidden = false;
  urlInput.value = item.url || item.src || '';
  document.getElementById('playlist-visibility-field').hidden = true;
  document.getElementById('playlist-delete').hidden = true;
  playlistModal.dataset.mode = 'rename-item';
  playlistModal.dataset.playlistId = playlistId;
  playlistModal.dataset.itemId = itemId;
  playlistModal.classList.add('open');
  document.getElementById('playlist-name').focus();
};

document.getElementById('playlist-modal-close').onclick = closePlaylistModal;
document.getElementById('playlist-modal-cancel').onclick = closePlaylistModal;
playlistModal.onclick = event => { if (event.target === playlistModal) closePlaylistModal(); };

document.getElementById('playlist-form').onsubmit = async event => {
  event.preventDefault();
  if (!canEditRoomContent()) return toast('Chỉ trưởng phòng hoặc admin mới sửa playlist.');
  const name = document.getElementById('playlist-name').value.trim();
  if (!name) return toast('Vui lòng nhập tên playlist.');
  try {
    if (playlistModal.dataset.mode === 'create') {
      const visibility = canManagePrivatePlaylists() ? playlistVisibilitySelect.value : 'public';
      const playlistRef = push(ref(database,playlistCollectionPath(visibility)));
      await set(playlistRef,{ name,visibility,shuffle:false,items:{} });
      activePlaylistId = playlistClientId(visibility,playlistRef.key);
    } else if (playlistModal.dataset.mode === 'rename-item') {
      const playlistId = playlistModal.dataset.playlistId;
      const itemId = playlistModal.dataset.itemId;
      if (!playlistId || !itemId || !playlists[playlistId]?.items?.[itemId]) return toast('Không tìm thấy video trong playlist.');
      const url = document.getElementById('playlist-item-url').value.trim();
      const updates = { title:name };
      if (url) updates.url = url;
      await update(ref(database, `${playlistPaths[playlistId]}/items/${itemId}`),updates);
      toast('Đã cập nhật video.');
    } else if (activePlaylistId) {
      const playlist = playlists[activePlaylistId];
      const oldPath = playlistPaths[activePlaylistId];
      const sourceId = playlistSourceIds[activePlaylistId];
      const visibility = canManagePrivatePlaylists() ? playlistVisibilitySelect.value : 'public';
      const newPath = `${playlistCollectionPath(visibility)}/${sourceId}`;
      const updatedPlaylist = { ...playlist,name,visibility };
      if (newPath !== oldPath) {
        await update(ref(database),{ [oldPath]:null,[newPath]:updatedPlaylist });
        activePlaylistId = playlistClientId(visibility,sourceId);
      } else {
        await update(ref(database,oldPath),{ name,visibility });
      }
    }
    closePlaylistModal();
  } catch (error) {
    console.error(error);
    toast('Không thể lưu playlist.');
  }
};

document.getElementById('playlist-delete').onclick = async () => {
  if (!canEditRoomContent() || !activePlaylistId) return;
  if (!confirm(translatePhrase('Xoá playlist này?'))) return;
  const playlistId = activePlaylistId;
  try {
    await remove(ref(database,playlistPaths[playlistId]));
    activePlaylistId = '';
    closePlaylistModal();
  } catch (error) {
    console.error(error);
    toast('Không thể xoá playlist.');
  }
};

document.getElementById('playlist-first-button').onclick = async () => {
  if (!activePlaylistId) return toast('Hãy chọn một playlist.');
  activePlaylistIndex = -1;
  playlistFailedItemKeys.clear();
  await playPlaylistNext(false);
};
document.getElementById('playlist-next-button').onclick = async () => {
  if (!activePlaylistId) return toast('Hãy chọn một playlist.');
  await playPlaylistNext(true);
};
document.getElementById('playlist-shuffle-button').onclick = async () => {
  if (!activePlaylistId) return toast('Hãy chọn một playlist.');
  if (!canEditRoomContent()) return toast('Chỉ trưởng phòng hoặc admin mới bật shuffle.');
  const playlist = playlists[activePlaylistId];
  const itemKeys = Object.keys(playlist?.items || {});
  const nextShuffle = !playlist?.shuffle;
  let shuffleOrder = null;
  if (nextShuffle) {
    shuffleOrder = [...itemKeys];
    for (let index = shuffleOrder.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffleOrder[index],shuffleOrder[swapIndex]] = [shuffleOrder[swapIndex],shuffleOrder[index]];
    }
    if (shuffleOrder.length > 1 && shuffleOrder.every((itemKey,index) => itemKey === itemKeys[index])) {
      shuffleOrder.push(shuffleOrder.shift());
    }
  }
  try {
    await update(ref(database,playlistPaths[activePlaylistId]),{ shuffle:nextShuffle,shuffleOrder });
  } catch (error) {
    console.error(error);
    toast('Không thể lưu playlist.');
  }
};

const mediaModal = document.getElementById('media-modal');
const mediaPlaylistSelect = document.getElementById('media-playlist');
const addOnlyButton = document.getElementById('add-playlist-only');
document.getElementById('add-media-btn').onclick = () => {
  document.getElementById('media-title-input').value = '';
  mediaModal.classList.add('open');
};
document.getElementById('empty-add-btn').onclick = () => {
  document.getElementById('media-title-input').value = '';
  mediaModal.classList.add('open');
};
document.querySelectorAll('[data-close]').forEach(button => button.onclick = () => document.getElementById(button.dataset.close).classList.remove('open'));
mediaModal.onclick = event => { if (event.target === mediaModal) mediaModal.classList.remove('open'); };

mediaPlaylistSelect.onchange = () => {
  addOnlyButton.disabled = !mediaPlaylistSelect.value;
};

async function submitMedia(playImmediately) {
  const url = document.getElementById('media-url').value.trim();
  const media = parseMedia(url);
  if (!media) return toast('Chưa nhận diện được liên kết video');
  const customTitle = document.getElementById('media-title-input').value.trim();
  if (customTitle) media.title = customTitle;
  const playlistId = mediaPlaylistSelect.value;
  if (!playImmediately && !playlistId) return toast('Hãy chọn playlist để thêm video.');
  const playButton = document.getElementById('play-media');
  playButton.disabled = true;
  addOnlyButton.disabled = true;
  try {
    if (playlistId) await addItemToPlaylist(playlistId,media,url);
    mediaModal.classList.remove('open');
    document.getElementById('media-url').value = '';
    document.getElementById('media-title-input').value = '';
    if (playImmediately) {
      loadMedia(media,true);
    } else {
      toast('Đã thêm video vào playlist.');
    }
  } catch (error) {
    console.error(error);
    toast('Không thể thêm video vào playlist.');
  } finally {
    playButton.disabled = false;
    addOnlyButton.disabled = !mediaPlaylistSelect.value;
  }
}

document.getElementById('play-media').onclick = () => submitMedia(true);
addOnlyButton.onclick = () => submitMedia(false);

function parseMedia(url) {
  url = url.trim();
  let id = '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu')) id = parsed.searchParams.get('v') || parsed.pathname.split('/').filter(Boolean).pop();
  } catch (error) {}
  if (url.match(/^[a-zA-Z0-9_-]{11}$/)) id = url;
  if (id) return { type:'youtube',id,title:'YouTube · ' + id };
  if (/\.m3u8($|\?|#)/i.test(url) || url.includes('m3u8')) return { type:'hls',url,title:'Luồng HLS' };
  return null;
}

function loadMedia(media,send = true) {
  cancelHlsTransitionRecovery();
  // re-parse when the stored url no longer matches the stored type/id (edited link)
  if (media.url) {
    const reparsed = parseMedia(media.url);
    if (reparsed && (reparsed.type !== media.type || (reparsed.type === 'youtube' && reparsed.id !== media.id))) {
      media = { ...media,...reparsed,title:media.title || reparsed.title };
    }
  }
  currentMedia = media;
  mediaTitleMilestone = 0;
  mediaTitleMilestoneMedia = null;
  playbackWasPaused = false;
  isApplyingRemote = !send;
  document.getElementById('empty-state').style.display = 'none';
  document.getElementById('media-title').textContent = media.title || 'Video';
  setHistory(media);
  if (media.type === 'youtube') loadYouTube(media.id);
  else loadHLS(media.url);
  if (send) writeState({ media,time:0,playing:false });
  isApplyingRemote = false;
}

function clearMediaPlayer() {
  cancelHlsTransitionRecovery();
  const wasApplyingRemote = isApplyingRemote;
  isApplyingRemote = true;
  currentMedia = null;
  playlistAutoPlay = false;
  window.pendingYouTubeId = null;
  window.pendingYouTubeAutoplay = false;

  if (window.ytReady && window.ytPlayer) {
    try {
      window.ytPlayer.stopVideo();
      window.ytPlayer.clearVideo();
    } catch (error) {
      console.error('Không thể dừng video YouTube khi đổi phòng.',error);
    }
  }

  if (window.hls) {
    window.hls.destroy();
    window.hls = null;
  }

  const video = document.getElementById('hls-video');
  video.onplay = null;
  video.onpause = null;
  video.onseeked = null;
  video.onseeking = null;
  video.onended = null;
  video.onerror = null;
  video.pause();
  video.removeAttribute('src');
  video.load();
  video.currentTime = 0;
  video.style.display = 'none';
  resetFullscreenGestureState();
  document.getElementById('player').style.display = 'block';
  document.getElementById('empty-state').style.display = 'flex';
  document.getElementById('media-title').textContent = 'Chưa chọn video';
  isApplyingRemote = wasApplyingRemote;
}

function loadYouTube(id) {
  document.getElementById('hls-video').style.display = 'none';
  document.getElementById('player').style.display = 'block';
  if (window.ytReady && window.ytPlayer) window.ytPlayer.cueVideoById(id);
  else window.pendingYouTubeId = id;
}

window.onYouTubeIframeAPIReady = function () {
  window.ytPlayer = new YT.Player('player',{videoId:window.pendingYouTubeId || '',host:'https://www.youtube-nocookie.com',playerVars:{autoplay:0,controls:1,rel:0,modestbranding:1,enablejsapi:1,fs:0},events:{onReady:()=>{window.ytReady=true;try { window.ytPlayer.setVolume(Math.round(fullscreenVolume * 100)); if (fullscreenVolume > 0 && window.ytPlayer.unMute) window.ytPlayer.unMute(); if (fullscreenVolume <= 0 && window.ytPlayer.mute) window.ytPlayer.mute(); } catch (error) {}if(window.pendingYouTubeId){const id=window.pendingYouTubeId;window.pendingYouTubeId=null;if(window.pendingYouTubeAutoplay){window.pendingYouTubeAutoplay=false;window.ytPlayer.loadVideoById(id);}else window.ytPlayer.cueVideoById(id);}},onStateChange:onYouTubeStateChange,onError:()=>{if(playlistAutoPlay){toast('Video lỗi, đang chuyển sang video tiếp theo.');skipFailedPlaylistItem();}}}});
};

function onYouTubeStateChange(event) {
  if (isApplyingRemote || !event) return;
  if (window.ytPlayer?.isMuted && window.ytPlayer?.getVolume) {
    try {
      if (!window.ytPlayer.isMuted() && window.ytPlayer.getVolume() === 0) {
        fullscreenVolume = 1;
        window.ytPlayer.setVolume(100);
        localStorage.setItem(fullscreenVolumeStorageKey,fullscreenVolume);
      }
    } catch (error) {}
  }
  if (event.data === YT.PlayerState.SEEKING) {
    scheduleSync();
  } else if (event.data === YT.PlayerState.PLAYING) {
    broadcastSync('play');
  } else if (event.data === YT.PlayerState.PAUSED) {
    broadcastSync('pause');
  } else if (event.data === YT.PlayerState.ENDED) {
    if (playlistAutoPlay) playPlaylistNext(true);
  } else if ([100,101,150].includes(event.data)) {
    if (playlistAutoPlay) skipFailedPlaylistItem();
  }
}

function cancelHlsTransitionRecovery() {
  const recovery = hlsTransitionRecovery;
  if (!recovery) return null;
  hlsTransitionRecovery = null;
  clearTimeout(recovery.timer);
  recovery.video.removeEventListener('loadedmetadata',recovery.onMetadata);
  recovery.video.removeEventListener('playing',recovery.onPlaying);
  return recovery.pendingSync;
}

function recoverHlsTransition(hls,video) {
  const position = video.currentTime;
  const wasPlaying = !video.paused;
  const recovery = { hls,video,pendingSync:null,timer:null,onMetadata:null,onPlaying:null };
  hlsTransitionRecovery = recovery;
  const finish = error => {
    if (hlsTransitionRecovery !== recovery) return;
    const pendingSync = cancelHlsTransitionRecovery();
    if (error) {
      console.error('Không thể khôi phục video HLS tại điểm chuyển.',error);
      toast('Không thể khôi phục video. Hãy tải lại trang.');
    }
    if (pendingSync) applySync(pendingSync);
  };
  recovery.onMetadata = () => {
    if (hlsTransitionRecovery !== recovery) return;
    try {
      recovery.video.currentTime = position;
      if (wasPlaying) recovery.video.play().catch(finish);
      else finish();
    } catch (error) {
      finish(error);
    }
  };
  recovery.onPlaying = () => finish();
  const replacement = video.cloneNode(false);
  replacement.id = 'hls-video';
  replacement.controls = true;
  replacement.controlsList = 'nofullscreen';
  replacement.playsInline = true;
  replacement.volume = video.volume;
  replacement.muted = video.muted;
  replacement.style.display = 'block';
  video.pause();
  video.replaceWith(replacement);
  replacement.addEventListener('loadedmetadata',recovery.onMetadata,{ once:true });
  replacement.addEventListener('playing',recovery.onPlaying,{ once:true });
  recovery.video = replacement;
  recovery.timer = setTimeout(() => finish(new Error('HLS recovery timed out')),20000);
  try {
    hls.destroy();
    window.hls = null;
    loadHLS(currentMedia.url,position);
  } catch (error) {
    finish(error);
  }
}

function loadHLS(url,startPosition = -1) {
  document.getElementById('player').style.display = 'none';
  const video = document.getElementById('hls-video');
  video.onerror = null;
  video.onseeking = null;
  video.style.display = 'block';
  video.volume = fullscreenVolume;
  video.muted = fullscreenVolume <= 0;
  video.onvolumechange = () => {
    if (!video.muted && video.volume === 0) {
      video.volume = 1;
      fullscreenVolume = 1;
      localStorage.setItem(fullscreenVolumeStorageKey,fullscreenVolume);
    }
  };
  if (window.hls) window.hls.destroy();
  if (window.Hls && Hls.isSupported()) {
    window.hls = new Hls({enableWorker:true,startPosition});
    const hls = window.hls;
    let previousContinuity = null;
    let lastRecoveryAt = -Infinity;
    video.onseeking = () => { if (!hlsTransitionRecovery) previousContinuity = null; };
    hls.on(Hls.Events.FRAG_CHANGED,(event,data) => {
      if (window.hls !== hls || currentMedia?.type !== 'hls') return;
      const frag = data.frag;
      if (!frag || !Number.isFinite(frag.cc)) return;
      const previous = previousContinuity;
      previousContinuity = frag.cc;
      if (!hlsRecoverySetting.checked || hlsTransitionRecovery || previous === null || previous === frag.cc ||
          video.seeking || video.paused || !Number.isFinite(frag.start) ||
          Math.abs(video.currentTime - frag.start) > 1.5 || Date.now() - lastRecoveryAt < 30000) return;
      setTimeout(() => {
        if (window.hls !== hls || currentMedia?.type !== 'hls' || !hlsRecoverySetting.checked ||
            hlsTransitionRecovery || previousContinuity !== frag.cc || video.seeking || video.paused ||
            video.currentTime < frag.start || video.currentTime - frag.start > 1.5 ||
            Date.now() - lastRecoveryAt < 30000) return;
        lastRecoveryAt = Date.now();
        recoverHlsTransition(hls,video);
      },Math.max(0,(frag.start - video.currentTime) * 1000) + 50);
    });
    window.hls.loadSource(url);
    window.hls.attachMedia(video);
    window.hls.on(Hls.Events.ERROR,(event,data) => {
      if (!data.fatal) return;
      toast('Không thể phát luồng này, đang chuyển video tiếp theo');
      if (playlistAutoPlay) skipFailedPlaylistItem();
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = url;
    video.onerror = () => {
      if (playlistAutoPlay) {
        toast('Không thể phát luồng này, đang chuyển video tiếp theo');
        skipFailedPlaylistItem();
      }
    };
  } else {
    toast('Trình duyệt không hỗ trợ M3U8');
    if (playlistAutoPlay) skipFailedPlaylistItem();
  }
  video.onplay = () => { if (!isApplyingRemote && !hlsTransitionRecovery) broadcastSync('play'); };
  video.onpause = () => { if (!isApplyingRemote && !hlsTransitionRecovery) broadcastSync('pause'); };
  video.onseeked = () => { if (!isApplyingRemote && !hlsTransitionRecovery) scheduleSync(); };
  video.onended = () => { if (playlistAutoPlay) playPlaylistNext(true); };
}

function writeState(values) {
  if (!currentRoomCode || !currentUser) return;
  update(ref(database, `rooms/${currentRoomCode}/state`), { ...values,updatedAt:serverTimestamp(),updatedBy:tabId });
}

function scheduleSync() {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => broadcastSync('seek'),350);
}

function broadcastSync(action = 'seek') {
  clearTimeout(syncTimer);
  if (!currentMedia) return;
  let time = 0;
  let playing = false;
  if (currentMedia.type === 'youtube' && window.ytReady && window.ytPlayer?.getCurrentTime) {
    time = window.ytPlayer.getCurrentTime();
    playing = window.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
  } else {
    const video = document.getElementById('hls-video');
    time = video.currentTime || 0;
    playing = !video.paused;
  }
  if (action === 'pause') {
    playbackWasPaused = true;
    showPlaybackActivity(currentProfile.displayName,'pause');
  }
  if (action === 'seek') {
    recentSeekAt = Date.now();
    showPlaybackActivity(currentProfile.displayName,'seek');
  }
  if (action === 'play' && playbackWasPaused && Date.now() - recentSeekAt > 1500) {
    playbackWasPaused = false;
    showPlaybackActivity(currentProfile.displayName,'play');
    showMediaTitleNotice();
  }
  writeState({ mediaType:currentMedia.type,time,playing,action,actorName:currentProfile.displayName });
}

function applySync(message) {
  if (!currentMedia || message.mediaType !== currentMedia.type) return;
  if (hlsTransitionRecovery) {
    hlsTransitionRecovery.pendingSync = message;
    return;
  }
  if (message.action && message.actorName && message.updatedAt && Date.now() - message.updatedAt < 5000) {
    if (message.action === 'pause') {
      playbackWasPaused = true;
      showPlaybackActivity(message.actorName || 'Người xem','pause');
    }
    if (message.action === 'seek') {
      recentSeekAt = Date.now();
      showPlaybackActivity(message.actorName || 'Người xem','seek');
    }
    if (message.action === 'play' && playbackWasPaused && Date.now() - recentSeekAt > 1500) {
      playbackWasPaused = false;
      showPlaybackActivity(message.actorName || 'Người xem','play');
      showMediaTitleNotice();
    }
  }
  isApplyingRemote = true;
  if (message.mediaType === 'youtube' && window.ytReady && window.ytPlayer) {
    try {
      const difference = Math.abs((window.ytPlayer.getCurrentTime || (() => 0))() - message.time);
      if (difference > 1.5) window.ytPlayer.seekTo(message.time,true);
      message.playing ? window.ytPlayer.playVideo() : window.ytPlayer.pauseVideo();
    } catch (error) {
      setTimeout(() => applySync(message),500);
      return;
    }
  } else {
    const video = document.getElementById('hls-video');
    if (Math.abs(video.currentTime - message.time) > 1.5) video.currentTime = message.time;
    message.playing ? video.play().catch(() => {}) : video.pause();
  }
  setTimeout(() => isApplyingRemote = false,400);
}

function showPlaybackActivity(name,action) {
  if (!['play','pause','seek'].includes(action)) return;
  clearTimeout(playbackActivityTimer);
  const notice = document.getElementById('playback-activity-notice');
  const actionText = currentLanguage === 'en'
    ? action === 'play' ? 'started playback' : action === 'pause' ? 'paused playback' : 'seeked playback'
    : action === 'play' ? 'đã phát' : action === 'pause' ? 'đã tạm dừng' : 'đã tua video';
  notice.textContent = `${name || 'Người xem'} ${actionText}`;
  notice.classList.add('show');
  playbackActivityTimer = setTimeout(() => notice.classList.remove('show'),3000);
}

function showMediaTitleNotice() {
  const title = currentMedia?.title || document.getElementById('media-title')?.textContent || 'Video';
  clearTimeout(activityTimer);
  clearInterval(playbackNoticeClockTimer);
  const notice = document.getElementById('playback-notice');
  notice.innerHTML = '<span class="playback-notice-label"></span><div class="playback-notice-rule"></div><strong class="playback-notice-title"></strong>';
  notice.querySelector('.playback-notice-label').textContent = formatPlaybackTime(getActivePlaybackInfo()?.time || 0);
  notice.querySelector('.playback-notice-title').textContent = title;
  notice.classList.add('show');
  playbackNoticeClockTimer = setInterval(() => {
    const timeLabel = notice.querySelector('.playback-notice-label');
    if (timeLabel) timeLabel.textContent = formatPlaybackTime(getActivePlaybackInfo()?.time || 0);
  },1000);
  activityTimer = setTimeout(() => {
    clearInterval(playbackNoticeClockTimer);
    notice.classList.remove('show');
  },5000);
}

function formatPlaybackTime(seconds) {
  seconds = Math.max(0,Math.floor(Number(seconds) || 0));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  if (hours > 0) return `${hours}:${String(minutes).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
  return `${minutes}:${String(secs).padStart(2,'0')}`;
}

function getActivePlaybackInfo() {
  if (!currentMedia) return null;
  if (currentMedia.type === 'youtube' && window.ytReady && window.ytPlayer?.getCurrentTime) {
    return {
      time:window.ytPlayer.getCurrentTime() || 0,
      playing:window.ytPlayer.getPlayerState() === YT.PlayerState.PLAYING
    };
  }
  const video = document.getElementById('hls-video');
  if (!video) return null;
  return { time:video.currentTime || 0,playing:!video.paused };
}

function checkMediaTitleMilestones() {
  const playback = getActivePlaybackInfo();
  if (!playback?.playing || !currentMedia) return;
  const mediaKey = `${currentMedia.type}:${currentMedia.id || currentMedia.url || ''}`;
  if (mediaTitleMilestoneMedia !== mediaKey) {
    mediaTitleMilestoneMedia = mediaKey;
    mediaTitleMilestone = 0;
  }
  const milestone = Math.floor(playback.time / 900);
  if (milestone < mediaTitleMilestone) mediaTitleMilestone = milestone;
  if (milestone > 0 && milestone > mediaTitleMilestone) {
    mediaTitleMilestone = milestone;
    showMediaTitleNotice();
  }
}

setInterval(checkMediaTitleMilestones,1000);

if (window.YT?.Player && !window.ytPlayer) window.onYouTubeIframeAPIReady();
setAuthMode('login');
