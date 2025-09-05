AddPrinter()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");
	
	lr_start_transaction("01_04_PrinterLogic_AddPrinter");

	web_submit_data("role.php", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t46.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={CurrentID}", ENDITEM, 
		"Name=nodeType", "Value=city", ENDITEM, 
		LAST);

	web_submit_data("management_mainpane.php", 
		"Action=https://{ENV}/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t47.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value={CurrentID}", ENDITEM, 
		LAST);

	web_submit_data("role.php_2", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t48.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={CurrentID}", ENDITEM, 
		"Name=nodeType", "Value=city", ENDITEM, 
		LAST);

	web_custom_request("addip.php", 
		"URL=https://{ENV}/admin/design/addip.php", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t49.inf", 
		"Mode=HTML", 
		"EncType=", 
		LAST);

	web_reg_find("Search=All",
		"Text=<result code=\"1\"><desc>Successful</desc>",
		LAST);

	web_submit_data("treeview_ajax.php", 
		"Action=https://{ENV}/admin/query/treeview_ajax.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t50.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=is_hidden", "Value=0", ENDITEM, 
		"Name=parentid", "Value={CurrentID}", ENDITEM, 
		"Name=classname", "Value=printer", ENDITEM, 
		"Name=title", "Value=testPrinter{CurrentID}", ENDITEM, 
		"Name=location", "Value=testLocation", ENDITEM, 
		"Name=comment", "Value=", ENDITEM, 
		"Name=update_printer_id", "Value=-1", ENDITEM, 
		"Name=ip_address", "Value=TestHostname", ENDITEM, 
		"Name=is_pull_printer", "Value=0", ENDITEM, 
		"Name=is_omplus_managed", "Value=0", ENDITEM, 
		"Name=os_4", "Value=", ENDITEM, 
		"Name=os_9", "Value=", ENDITEM, 
		"Name=os_99", "Value=", ENDITEM, 
		"Name=os_7", "Value=", ENDITEM, 
		"Name=os_10", "Value=", ENDITEM, 
		"Name=os_50", "Value=", ENDITEM, 
		"Name=os_61", "Value=", ENDITEM, 
		"Name=os_65", "Value=", ENDITEM, 
		"Name=mouseleft", "Value=0", ENDITEM, 
		"Name=mousetop", "Value=0", ENDITEM, 
		"Name=objectid", "Value=", ENDITEM, 
		LAST);

	web_submit_data("role.php_3", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t51.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={PreviousID}", ENDITEM, 
		"Name=nodeType", "Value=printer", ENDITEM, 
		LAST);

	web_submit_data("management_mainpane.php_2", 
		"Action=https://{ENV}/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/index.php", 
		"Snapshot=t52.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value={PreviousID}", ENDITEM, 
		LAST);

	lr_end_transaction("01_04_PrinterLogic_AddPrinter", LR_AUTO);

	return 0;
}