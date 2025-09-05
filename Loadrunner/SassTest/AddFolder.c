AddFolder()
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
		"Snapshot=t26.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value=2", ENDITEM, 
		"Name=nodeType", "Value=account", ENDITEM, 
		LAST);

	web_custom_request("addfolder.php", 
		"URL=https://perfeng01.pl-stage3.com/admin/design/addfolder.php?usepos=1", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t27.inf", 
		"Mode=HTML", 
		"EncType=", 
		LAST);

	web_submit_data("treeview_ajax.php", 
		"Action=https://perfeng01.pl-stage3.com/admin/query/treeview_ajax.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t28.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=is_hidden", "Value=0", ENDITEM, 
		"Name=parentid", "Value=2", ENDITEM, 
		"Name=classname", "Value=folder", ENDITEM, 
		"Name=title", "Value=TestFolder", ENDITEM, 
		"Name=mouseleft", "Value=0", ENDITEM, 
		"Name=mousetop", "Value=0", ENDITEM, 
		"Name=objectid", "Value=", ENDITEM, 
		LAST);

	web_submit_data("role.php_2", 
		"Action=https://perfeng01.pl-stage3.com/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t29.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value=20011", ENDITEM, 
		"Name=nodeType", "Value=folder", ENDITEM, 
		LAST);

	web_submit_data("management_mainpane.php", 
		"Action=https://perfeng01.pl-stage3.com/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t30.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value=20011", ENDITEM, 
		LAST);

	return 0;
}