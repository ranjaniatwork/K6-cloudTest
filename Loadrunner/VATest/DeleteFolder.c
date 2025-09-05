DeleteFolder()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");
	
	randNum = (rand() % count) + 2;
	lr_output_message("Random Number: %d", randNum);
	lr_save_string(lr_paramarr_idx("pAllIds", randNum), "CurrentID");
	lr_save_string(lr_paramarr_idx("pAllTypes", randNum), "CurrentType");
	lr_save_string(lr_paramarr_idx("pAllIds", randNum-1), "PreviousID");
	lr_save_string(lr_paramarr_idx("pAllTypes", randNum-1), "PreviousType");
	
	lr_output_message(lr_eval_string("DeleteID: {CurrentID}"));

	lr_start_transaction("01_05_PrinterLogic_DeleteFolder");

	web_submit_data("role.php", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t39.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={CurrentID}", ENDITEM, 
		"Name=nodeType", "Value={CurrentType}", ENDITEM, 
		LAST);

	web_submit_data("management_mainpane.php", 
		"Action=https://{ENV}/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t40.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value={CurrentID}", ENDITEM, 
		LAST);

	web_reg_find("Search=All",
		"Text=<result code=\"1\"><desc>Successful</desc",
		LAST);

	web_submit_data("server_write_requests.php", 
		"Action=https://{ENV}/admin/query/server_write_requests.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t41.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=overview_delete", ENDITEM, 
		"Name=node_ids[]", "Value={CurrentID}", ENDITEM,
		LAST);

	web_submit_data("role.php_3", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t44.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={PreviousID}", ENDITEM, 
		"Name=nodeType", "Value={PreviousType}", ENDITEM, 
		LAST);

	web_submit_data("management_mainpane.php_3", 
		"Action=https://{ENV}/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t45.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value={PreviousID}", ENDITEM, 
		LAST);

	lr_end_transaction("01_05_PrinterLogic_DeleteFolder", LR_AUTO);

	return 0;
}