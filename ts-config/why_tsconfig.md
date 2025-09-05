### Why? 

sometimes when use set followed by property name, ts will not compile, so we need ES5

The command in this case would look like,

`tsc --target ES5 --noEmitOnError filename.ts`

We have lot of tags in here. We can configure this in the ts config file, so they are automatically considered when we compile. 

The following command will auto create the tsc config file (tsconfig.json)

`tsc --init`