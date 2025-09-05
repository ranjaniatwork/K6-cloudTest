AddFolder()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_reg_find("Search=All",
		"Text=<result code=\"1\"><desc>Successful</desc>",
		LAST);
	if(randNum<1){
		randNum = (rand() % count) + 1;
		lr_output_message("Random Number: %d", randNum);
		lr_save_string(lr_paramarr_idx("pAllIds", randNum), "CurrentID");
	}
	
	lr_start_transaction("01_03_AddFolder");

	web_submit_data("role.php", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t14.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={CurrentID}", ENDITEM, 
		"Name=nodeType", "Value={CurrentType}", ENDITEM, 
		LAST);

	web_custom_request("addfolder.php", 
		"URL=https://{ENV}/admin/design/addfolder.php?usepos=1", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t15.inf", 
		"Mode=HTML", 
		"EncType=", 
		LAST);

	web_reg_find("Search=All",
		"Text=<result code=\"1\"><desc>Successful</desc>",
		LAST);

/*Correlation comment - Do not change!  Original value='6' Name ='CorrelationParameter' Type ='Manual'*/
	web_reg_save_param_ex(
		"ParamName=NewFolderID",
		"LB=/desc><id>",
		"RB=</id>",
		SEARCH_FILTERS,
		"Scope=Body",
		LAST);

	web_submit_data("treeview_ajax.php", 
		"Action=https://{ENV}/admin/query/treeview_ajax.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t16.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=is_hidden", "Value=0", ENDITEM, 
		"Name=parentid", "Value={CurrentID}", ENDITEM, 
		"Name=classname", "Value=folder", ENDITEM, 
		"Name=title", "Value=parent_{CurrentID}", ENDITEM, 
		"Name=mouseleft", "Value=0", ENDITEM, 
		"Name=mousetop", "Value=0", ENDITEM, 
		"Name=objectid", "Value=", ENDITEM, 
		LAST);
	
	lr_save_string(lr_eval_string("{CurrentID}"), "PreviousID");
	lr_save_string(lr_eval_string("{NewFolderID}"), "CurrentID");
	lr_save_string("city", "CurrentType");
	lr_output_message(lr_eval_string("newfolder: {NewFolderID}"));
	lr_output_message(lr_eval_string("CurrentID: {CurrentID}"));
		
//	web_reg_find("Search=All",
//		"Text=<result code=\"1\"><desc>Successful</desc>",
//		LAST);
	
	web_submit_data("role.php_2", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t17.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={NewFolderID}", ENDITEM, 
		"Name=nodeType", "Value=folder", ENDITEM, 
		LAST);

	web_submit_data("management_mainpane.php", 
		"Action=https://{ENV}/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t18.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value={NewFolderID}", ENDITEM, 
		LAST);
	
	lr_end_transaction("01_03_AddFolder", LR_AUTO);

	return 0;
}