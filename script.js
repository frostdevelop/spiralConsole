const cons = new spiralConsole(document.body,{t:'Testing Console',s:'Welcome to the test swirl console!'});
console.log(cons.title);
console.log(cons.subtitle);
cons.log('Hello World!');
cons.log('WARNING!',1);
cons.log('ERROR!',2);
cons.log('USER!',3);
function myLog(m){
	console.log(m);
}
function printHelp(){
	cons.log('Test Help\n0 arguments:\n\thelp:prints help\n\ton:Turns real logging on\n\toff: Turns real logging off\n1 argument:\n\techo [message]: Echos [message] back in the console\n\twarn [message]: Echos [message] back in console using warn\n\terror [message]: Echos [message] back in console using error\n\ttitle [title]: Sets [title] as the title\n\tsubtitle [subtitle]: Sets [subtitle] as the subtitle');
}
cons.onInput(myLog);
cons.onInput(m=>{
	const d=m.split(' ');
	switch(d.length){
	case 1:
		switch(d[0]){
			case 'off':
				cons.offInput(myLog);
				break;
			case 'on':
				cons.onInput(myLog);
				break;
			case 'help':
				printHelp();
				break;
			default:
				cons.log('Invalid Command: No commands of length 1 and name '+d[0],2);
		}
		break;
	case 2:
		switch(d[0]){
			case 'echo':
				cons.log(d[1]);
				break;
			case 'warn':
				cons.log(d[1],1);
				break;
			case 'error':
				cons.log(d[1],2);
				break;
			case 'title':
				cons.title = d[1];
				break;
			case 'subtitle':
				cons.subtitle = d[1];
				break;
			default:
				cons.log('Invalid Command: No commands of length 2 and name '+d[0],2);
		}
		break;
	default:
		cons.log('Invalid Command: No commands of length '+d.length.toString(),1);
	}
});
printHelp();