OpenApp()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_reg_find("Text=PrinterLogic", 
		LAST);

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	lr_start_transaction("01_01_PrinterLogic_OpenApp");

	web_url("admin", 
		"URL=https://{ENV}/admin/", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=", 
		"Snapshot=t36.inf", 
		"Mode=HTML", 
		LAST);

	web_url("start-session", 
		"URL=https://{ENV}/admin/start-session", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t37.inf", 
		"Mode=HTML", 
		LAST);

	web_submit_data("browse_complete.php", 
		"Action=https://{ENV}/lib/common/browse_complete.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t38.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=autoselectdefault", "Value=false", ENDITEM, 
		"Name=child_id", "Value=0", ENDITEM, 
		"Name=filter_name", "Value=admin_console_folder", ENDITEM, 
		"Name=formatter_name", "Value=json", ENDITEM, 
		"Name=open_root", "Value=1", ENDITEM, 
		"Name=node_id_prefix", "Value=b", ENDITEM, 
		"Name=use_checkboxes", "Value=0", ENDITEM, 
		LAST);

	lr_end_transaction("01_01_PrinterLogic_OpenApp", LR_AUTO);

	return 0;
}