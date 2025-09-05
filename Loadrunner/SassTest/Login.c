Login()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");
	web_add_auto_header("x-site-id", "perfeng01");
	
	web_custom_request("httpapi", 
		"URL=https://api2.amplitude.com/2/httpapi", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/", 
		"Snapshot=t36.inf", 
		"Mode=HTML", 
		"EncType=application/json", 
		"Body={\"api_key\":\"f8cc4558e3b96fd76da7dcd0acdc1c6e\",\"events\":[{\"device_id\":\"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e\",\"session_id\":1756828980745,\"time\":1756829062648,\"platform\":\"Web\",\"language\":\"en-US\",\"ip\":\"$remote\",\"insert_id\":\"6367af12-5c4a-4605-9f80-46efc56f3957\",\"event_type\":\"[Amplitude] Form Started\",\"event_properties\":{\"[Amplitude] Form ID\":\"admin-login\",\"[Amplitude] Form Name\":\"\",\"[Amplitude] Form Destination\":\"https://perfeng01.vac.pl-stage3.com/"
		"login?redirect=/print\"},\"event_id\":3,\"library\":\"amplitude-ts/2.20.1\",\"user_agent\":\"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36\"}],\"options\":{},\"client_upload_time\":\"2025-09-02T16:04:23.655Z\",\"request_metadata\":{\"sdk\":{\"metrics\":{\"histogram\":{}}}}}", 
		LAST);

	web_custom_request("simple",
		"URL=https://plat-api.app.pl-stage3.com/v1/login/simple",
		"Method=POST",
		"TargetFrame=",
		"Resource=0",
		"RecContentType=application/json",
		"Referer=https://perfeng01.vac.pl-stage3.com/",
		"Snapshot=t37.inf",
		"Mode=HTML",
		"EncType=application/json",
		"Body={\"username\":\"devops@vasion.com\",\"password\":\"P3rftesting!\"}",
		LAST);


	web_url("users", 
		"URL=https://plat-api.app.pl-stage3.com/v1/tokens/users", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/", 
		"Snapshot=t38.inf", 
		"Mode=HTML", 
		LAST);

	web_url("perfeng01.vac.pl-stage3.com", 
		"URL=https://perfeng01.vac.pl-stage3.com/?redirect=%2Fprint", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.vac.pl-stage3.com/login?redirect=/print", 
		"Snapshot=t39.inf", 
		"Mode=HTML", 
		LAST);

	web_revert_auto_header("accept-language");

	web_url("importmap.json", 
		"URL=https://perfeng01.vac.pl-stage3.com/vac-ui-stack/importmap.json", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/?redirect=%2Fprint", 
		"Snapshot=t40.inf", 
		"Mode=HTML", 
		LAST);

	web_add_header("accept-language", 
		"en-US,en;q=0.9");

	web_url("print", 
		"URL=https://perfeng01.vac.pl-stage3.com/print", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.vac.pl-stage3.com/?redirect=%2Fprint", 
		"Snapshot=t41.inf", 
		"Mode=HTML", 
		LAST);

	web_url("importmap.json_2", 
		"URL=https://perfeng01.vac.pl-stage3.com/vac-ui-stack/importmap.json", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/print", 
		"Snapshot=t42.inf", 
		"Mode=HTML", 
		LAST);

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_reg_save_param("pToken",
		"LB=token\":\"",
		"RB=\"}",
		LAST);

	web_custom_request("one-time-tokens", 
		"URL=https://plat-api.app.pl-stage3.com/v1/one-time-tokens", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/", 
		"Snapshot=t43.inf", 
		"Mode=HTML", 
		"EncType=", 
		LAST);

	web_reg_find("Text=PrinterLogic", 
		LAST);

	web_revert_auto_header("accept-language");
	//"csrf-token" content="65zttQAjQEWLUvPeYYiapNkIbawjW4QiSj5Ugx4d">

	web_reg_save_param("CSRF_Token",
		"LB=csrf-token\" content=\"",
		"RB=\">",
		LAST);
	
	web_submit_data("admin", 
		"Action=https://perfeng01.pl-stage3.com/admin/", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.vac.pl-stage3.com/", 
		"Snapshot=t44.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=ott", "Value={pToken}", ENDITEM, //80e76e44-8816-11f0-9027-061857b22d3b
		LAST);

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_add_auto_header("x-csrf-token",
		"{CSRF_Token}");

	web_url("start-session", 
		"URL=https://perfeng01.pl-stage3.com/admin/start-session", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t45.inf", 
		"Mode=HTML", 
		LAST);

	web_submit_data("browse_complete.php", 
		"Action=https://perfeng01.pl-stage3.com/lib/common/browse_complete.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t46.inf", 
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

	web_submit_data("browse_complete.php_2", 
		"Action=https://perfeng01.pl-stage3.com/lib/common/browse_complete.php?", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t47.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=autoselectdefault", "Value=false", ENDITEM, 
		"Name=child_id", "Value=0", ENDITEM, 
		"Name=filter_name", "Value=admin_console_navigation", ENDITEM, 
		"Name=formatter_name", "Value=json", ENDITEM, 
		"Name=open_root", "Value=1", ENDITEM, 
		"Name=display_non_folders", "Value=1", ENDITEM, 
		LAST);

	web_reg_find("Search=Body",
		"Text=<result code=\"1\"><desc>Successful</desc>",
		LAST);

	web_submit_data("role.php", 
		"Action=https://perfeng01.pl-stage3.com/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t48.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value=2", ENDITEM, 
		"Name=nodeType", "Value=account", ENDITEM, 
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
		"Snapshot=t49.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value=2", ENDITEM, 
		LAST);

	return 0;
}