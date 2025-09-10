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
export function findByType(node, r, results = []) {
  if (node.r === r) results.push(node);
  if (Array.isArray(node.n)) {
    for (const child of node.n) {
      findByType(child, r, results);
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
