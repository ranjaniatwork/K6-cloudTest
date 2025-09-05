AddPrinter()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_submit_data("role.php", 
		"Action=https://perfeng01.pl-stage3.com/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t31.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value=20011", ENDITEM, 
		"Name=nodeType", "Value=folder", ENDITEM, 
		LAST);

	web_custom_request("addip.php", 
		"URL=https://perfeng01.pl-stage3.com/admin/design/addip.php", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t32.inf", 
		"Mode=HTML", 
		"EncType=", 
		LAST);

	web_submit_data("treeview_ajax.php", 
		"Action=https://perfeng01.pl-stage3.com/admin/query/treeview_ajax.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t33.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=is_hidden", "Value=0", ENDITEM, 
		"Name=parentid", "Value=20011", ENDITEM, 
		"Name=classname", "Value=printer", ENDITEM, 
		"Name=title", "Value=testPrinter1", ENDITEM, 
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
		EXTRARES, 
		"Url=/assets/images/loading51.gif", "Referer=https://perfeng01.pl-stage3.com/admin/", ENDITEM, 
		LAST);

	web_submit_data("role.php_2", 
		"Action=https://perfeng01.pl-stage3.com/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t34.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value=20012", ENDITEM, 
		"Name=nodeType", "Value=printer", ENDITEM, 
		LAST);

	web_revert_auto_header("accept-language");

	web_add_header("accept-language", 
		"en-US,en;q=0.9");

	web_submit_data("management_mainpane.php", 
		"Action=https://perfeng01.pl-stage3.com/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t35.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value=20012", ENDITEM, 
		EXTRARES, 
		"Url=https://static-cdn.pl-stage3.com/ui/qr-release/css/qr_release_ui.css", "Referer=https://perfeng01.pl-stage3.com/", ENDITEM, 
		LAST);

	return 0;
}