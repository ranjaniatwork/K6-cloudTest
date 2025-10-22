// array to store all failure records
export let failureLogs = [];

export function checkResponse(res, opts = {}) {
  const {
    expectStatus = 200,
    mustInclude = null,   // string or regex
  } = opts;

  let ok = true;
  let errors = [];

  // status check
  if (expectStatus && res.status !== expectStatus) {
    ok = false;
    errors.push(`Expected status ${expectStatus} but got ${res.status}`);
  }

  // body check
  if (mustInclude) {
    if (typeof mustInclude === "string" && !res.body.includes(mustInclude)) {
      ok = false;
      errors.push(`Response body did not include "${mustInclude}"`);
    }
    if (mustInclude instanceof RegExp && !mustInclude.test(res.body)) {
      ok = false;
      errors.push(`Response body did not match ${mustInclude}`);
    }
  }

  // if failed → log & store
  if (!ok) {
    const failureRecord = {
      timestamp: new Date().toISOString(),
      errors,
      request: {
        method: res.request?.method,
        url: res.request?.url,
        headers: res.request?.headers,
        body: res.request?.body,
      },
      response: {
        status: res.status,
        headers: res.headers,
        body: res.body,
      },
    };

    console.error("❌ Request failed:", JSON.stringify(failureRecord));

    // save failure
    failureLogs.push(failureRecord);
  }

  return ok;
}

export function getResourceIdFromObject(data, targetId, resourceType) {
  function findNodeById(node, id) {
    if (String(node.id) === String(id)) return node;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const found = findNodeById(child, id);
        if (found) return found;
      }
    }
    return null;
  }

  function findResourceId(node, type) {
    if (node.r === type) return node.id;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const found = findResourceId(child, type);
        if (found) return found;
      }
    }
    return null;
  }

  const node = findNodeById(data, targetId);
  if (!node) {
    console.error(`${resourceType} with id ${targetId} not found`);
    return null;
  }

  if (node.r === resourceType) return node.id;

  const foundId = findResourceId(node, resourceType);
  if (!foundId) {
    console.error(`No ${resourceType} found under node id ${targetId}`);
    return null;
  }
  return foundId;
}

export function addItemToJson(data, parentId, type, title, id) {
  if (!id) {
    console.error("Error: ID must be provided for the new item.");
    return false;
  }

  // recursive search to find the parent node
  function findNodeById(node, id) {
    if (node.id === id) return node;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const found = findNodeById(child, id);
        if (found) return found;
      }
    }
    return null;
  }

  const parentNode = findNodeById(data, parentId);
  if (!parentNode) {
    console.error(`Parent node with id ${parentId} not found`);
    return false;
  }

  if (!parentNode.n) parentNode.n = []; // ensure "n" array exists

  const newItem = {
    r: type,
    t: title,
    id: id,
    oid: 0,
    ci: 0
  };

  // if adding a city, initialize "n" array for children
  if (type === "city") newItem.n = [];

  parentNode.n.push(newItem);
  return newItem; // return the newly added item
}

// Recursive search for node by id
export function findById(node, id) {
  if (node.id === id) return node;
  if (Array.isArray(node.n)) {
    for (const child of node.n) {
      const found = findById(child, id);
      if (found) return found;
    }
  }
  return null;
}

// Recursive search for all nodes with given "r" type
export function findByType(node, r, root, results = []) {
  if (node.r && node.r === r && node.t !== root) {
    results.push(node);
  }
  if (Array.isArray(node.n)) {
    for (const child of node.n) {
      findByType(child, r, root, results);
    }
  }
  return results;
}

// Add new child object under parent with targetId
export function addObject(root, targetId, newObj) {
  const parent = findById(root, targetId);
  if (!parent) return false;
  if (!Array.isArray(parent.n)) parent.n = [];
  parent.n.push(newObj);
  return true;
}

// Remove object by id (recursively)
export function removeById(node, id) {
  if (!Array.isArray(node.n)) return false;
  
  const index = node.n.findIndex(child => child.id === id);
  if (index !== -1) {
    node.n.splice(index, 1);
    return true;
  }
  
  for (const child of node.n) {
    if (removeById(child, id)) return true;
  }
  
  return false;
}

export function findNode(tree, targetId, targetType) {
  function search(node) {
    if (
      node &&
      node.id != null &&
      node.r != null &&
      String(node.id) === String(targetId) &&
      node.r === targetType
    ) {
      return node;
    }
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        const result = search(child);
        if (result) return result;
      }
    }
    return null;
  }
  return search(tree);
}

export function validateItem(tree, targetId, targetType) {
  function search(node) {
    if (
      node &&
      node.id != null &&
      node.r != null &&
      String(node.id) === String(targetId) &&
      node.r === targetType
    ) {
      return true;
    }
    if (Array.isArray(node?.n)) {
      for (const child of node.n) {
        if (search(child)) return true;
      }
    }
    return false;
  }
  return search(tree);
}

export function findParentId(node, targetId, targetType, parentId = null) {
  // First check if target exists at all
  if (!validateItem(node, targetId, targetType)) {
    const found = findByType(node, 'city')
    if(found.length > 2){
      const num =Math.floor(Math.random() * (found.length - 1)) + 1;
      return found[num].id
    }
    return null;
  }

  // Normal recursion
  if (String(node.id) === String(targetId)) {
    return parentId;
  }

  if (Array.isArray(node.n)) {
    for (const child of node.n) {
      const result = findParentId(child, targetId, node.id);
      if (result !== null) {
        return result;
      }
    }
  }
  return null;
}

export function findBranchByName(node, targetName) {
  if (node.t === targetName) {
    return node; // return the full branch starting here
  }

  if (Array.isArray(node.n)) {
    for (const child of node.n) {
      const result = findBranchByName(child, targetName);
      if (result) return result;
    }
  }

  return null; // not found in this branch
}

// Count occurrences of each resource type across the provided data tree
export function getCountByType(data) {
  const counts = {};

  function walk(node) {
    if (!node) return;
    if (node.r) counts[node.r] = (counts[node.r] || 0) + 1;
    if (Array.isArray(node.n)) {
      for (const child of node.n) walk(child);
    }
  }

  walk(data);
  return counts;
}

// For a given folder id (folder type is 'city'), return counts of types inside that folder and total count
export function getCountInFolder(data, folderId) {
  // find the node first
  const folder = findById(data, folderId);
  if (!folder) {
    console.error(`Folder id ${folderId} not found`);
    return null;
  }

  // user specified that a folder is represented by r === 'city'
  if (folder.r !== 'city') {
    console.error(`Node id ${folderId} is not a folder (expected r==='city', got r==='${folder.r}')`);
    return null;
  }

  const counts = {};
  let total = 0;

  function walk(node) {
    if (!node) return;
    if (node.r) {
      counts[node.r] = (counts[node.r] || 0) + 1;
      total++;
    }
    if (Array.isArray(node.n)) {
      for (const child of node.n) walk(child);
    }
  }

  walk(folder);
  return { folderId, counts, total };
}

// Return how many folders deep the node with `id` is. Assumption: folder nodes are those with r==='city'.
// Depth counts folder nodes along the path from the root to the target (including the target if it is a folder).
export function getFolderDepth(data, id) {
  const path = [];

  function findPath(node, target) {
    if (!node) return false;
    path.push(node);
    if (String(node.id) === String(target)) return true;
    if (Array.isArray(node.n)) {
      for (const child of node.n) {
        if (findPath(child, target)) return true;
      }
    }
    path.pop();
    return false;
  }

  const found = findPath(data, id);
  if (!found) {
    console.error(`Node id ${id} not found`);
    return null;
  }

  // count folder nodes (r === 'city') in the path
  let depth = 0;
  for (const node of path) {
    if (node && node.r === 'city') depth++;
  }
  return depth;
}

export var encode = {
	alphabet: ['A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z','a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z','0','1','2','3','4','5','6','7','8','9','+','/'],
	dec2bin: function (dec) {
		return ('00000000' + (dec >>> 0).toString(2)).slice(-8);
	},

	bin2dec: function (binStr) {
		return parseInt(binStr,2);
	},

	char2dec: function (alpha) {
		if(alpha.length > 1 || alpha.length < 1){
			return null;
		}
		return alpha.charCodeAt(0);
	},

	string2byteStr: function (str){
    let D, B;
		var byteStr = '';
		for(var i=0;i<str.length;i++){
			D = this.char2dec(str[i]);
			B = this.dec2bin(D);
			byteStr += B;
		}
		return byteStr;
	},

	splitAtSix: function (str) {
		var sixBinArr = [];
		var t = '';
		for(var i = 0; i < str.length; i++){
			t += str[i];
			if(t.length % 6 == 0 && i != 0){
				sixBinArr.push(t);
				t = '';
			}
		}
		return sixBinArr;
	},

	bin2char64: function (str) {
		var idx = parseInt(str,2);
		return this.alphabet[idx];
	},

	padString: function (str){
		// padd to length of 63
		var overallLength = str.length + ( 3 - (str.length % 3)); // how many to get to multiple of 3
		var neededChars = 0;
		if(overallLength < 63){
			neededChars = 63 - overallLength;
		}
		for(var i = 0; i < neededChars; i++){
			var random = String.fromCharCode(Math.floor(Math.random() * (126 - 0) + 0));
			str += random;
		}
		return str; // should be 63 characters
	},

	encode: function (str) {
		// padd to min length of 63, multiple of 3
		str = this.padString(str);
		// change to binary string
		var string = this.string2byteStr(str);
		// split
		var a = this.splitAtSix(string);
		var sixFourCharStr = '';
		// convert
		for(var i = 0; i < a.length; i++){
			var c = this.bin2char64(a[i]);
			sixFourCharStr += c;
		}
		return sixFourCharStr;
	},

	run: function (str) {
		var utf8EncodedStr = encodeURIComponent(str);
		var length = utf8EncodedStr.length;
		var firstEncoded = this.encode(utf8EncodedStr);
		var lenHex = length.toString(16);
		var preEncoded = '0x' + lenHex + '~' + firstEncoded;
		var lastEncoded = this.encode(preEncoded);
		return lastEncoded;
	}
};