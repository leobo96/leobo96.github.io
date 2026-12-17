// Generic rules copied from the Plannix oxlint pack (96-toolkit/plugins/guard/oxlint-plugins).
// Only rules that are site-relevant and run with 0 findings are kept.
const mk = (create) => ({ meta: { type: "problem" }, create });
const jsxName = (n) =>
  n.type === "JSXIdentifier"
    ? n.name
    : n.type === "JSXMemberExpression"
      ? `${jsxName(n.object)}.${n.property.name}`
      : "";

const rules = {
  "leo-no-literal-motion-duration": {
    meta: { type: "problem" },
    create(context) {
      return {
        Property(node) {
          const k = node.key;
          const name =
            k.type === "Identifier"
              ? k.name
              : k.type === "Literal"
                ? k.value
                : null;
          if (
            name === "duration" &&
            node.value.type === "Literal" &&
            typeof node.value.value === "number"
          )
            context.report({ node, message: "literal duration" });
        },
        JSXAttribute(node) {
          const v = node.value;
          if (
            v &&
            v.type === "Literal" &&
            typeof v.value === "string" &&
            /(?:^|[\s:"'])duration-[0-9]+(?:[\s"']|$)/.test(v.value)
          )
            context.report({ node: v, message: "literal duration class" });
        },
      };
    },
  },
  "leo-no-hex-color-literal": {
    meta: { type: "problem" },
    create(context) {
      return {
        Literal(node) {
          if (
            typeof node.value === "string" &&
            /^#(?:[0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(
              node.value,
            ) &&
            node.parent.type !== "JSXAttribute"
          )
            context.report({ node, message: "hex colour" });
        },
      };
    },
  },
  "leo-no-console-log-warn": {
    meta: { type: "problem" },
    create(context) {
      return {
        CallExpression(node) {
          const f = node.callee;
          if (
            f.type === "MemberExpression" &&
            !f.computed &&
            f.object.type === "Identifier" &&
            f.object.name === "console" &&
            (f.property.name === "log" || f.property.name === "warn")
          )
            context.report({ node, message: "console.log/warn" });
        },
      };
    },
  },
  "leo-no-link-onclick-without-href": {
    meta: { type: "problem" },
    create(context) {
      return {
        JSXOpeningElement(node) {
          if (jsxName(node.name) !== "Link" || node.selfClosing) return;
          const names = node.attributes
            .filter((a) => a.type === "JSXAttribute")
            .map((a) => a.name.name);
          if (names.includes("onClick") && !names.includes("href"))
            context.report({ node, message: "Link onClick without href" });
        },
      };
    },
  },
  "leo-no-module-level-let": mk((context) => ({
    VariableDeclaration(node) {
      if (node.kind !== "let") return;
      const p = node.parent;
      if (
        p.type === "Program" ||
        (p.type === "ExportNamedDeclaration" && p.parent.type === "Program")
      )
        context.report({ node, message: "module-level let" });
    },
  })),
};

export default { meta: { name: "site" }, rules };
