Action()
{
	OpenApp();
	Login();
	for(i = 0; i<5; i++){
		AddFolder();
	}
	AddPrinter();
	DeleteFolder();
	
	return 0;
}
