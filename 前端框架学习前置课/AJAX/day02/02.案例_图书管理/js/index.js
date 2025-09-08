/**
 * 目标1：渲染图书列表
 *  1.1 获取数据

 */
const creator = '老张'
// 封装-获取并渲染图书列表函数
function getBookList(){
  axios({
    url:'http://hmajax.itheima.net/api/books',
    params:{
      // 外号：获取对应数据
      creator
    }
  }).then(result => {
    // console.log(result)
    const bookList = result.data.data
    // console.log(bookList)
    // 1.2 渲染数据
    const htmlStr = bookList.map((item,index) => {
      return`<tr>
          <td>${ index + 1}</td>
          <td>${item.bookname}</td>
          <td>${item.author}</td>
          <td>${item.publisher}</td>
          <td data-id=${item.id}>
            <span class="del">删除</span>
            <span class="edit">编辑</span>
          </td>
        </tr>`
    }).join('')
    // console.log(htmlStr)
    document.querySelector('.list').innerHTML = htmlStr
    
  })
}
// 网页加载运行，获取并渲染列表一次
getBookList()
// 目标2：添加图书
// 2.1新增弹框->显示和隐藏
// 创建弹框对象
const addModalDom = document.querySelector('.add-modal') 
const addModal = new bootstrap.Modal(addModalDom)
// 保存按钮->点击->隐藏弹框
document.querySelector('.add-btn').addEventListener('click',function(){
  // 2.2收集表单数据，并提交到服务器保存
  const addForm = document.querySelector('.add-form')
  const bookObj = serialize(addForm,{hash:true,empty:true})
  console.log(bookObj)
  // 提交到服务器
  axios({
    url:'http://hmajax.itheima.net/api/books',
    method:'post',
    data:{
      ...bookObj,
      creator
    }
  }).then(result => {
    console.log(result)
    // 2.3添加成功后，重新请求并渲染图书列表
    getBookList()
    // 重置表单
    addForm.reset()
    // 隐藏弹框
    addModal.hide()
  })
  
  addModal.hide()
})
// 目标3：删除图书
// 3.1点击删除按钮，获取当前图书id
// 删除元素->点击（事件委托）
document.querySelector('.list').addEventListener('click',e=>{
  // 获取触发事件目标元素
  // console.log(e.target)
  // 判断是否点击删除按钮
  if(e.target.classList.contains('del')){
    // console.log('点击删除按钮')
    const theId = e.target.parentNode.dataset.id
    // console.log(theId)
    // 3.2调用删除接口
    axios({
      // 在路径上传参
      url:`http://hmajax.itheima.net/api/books/${theId}`,
      method:'delete'
    }).then(result => {
      console.log(result)
      // 3.3刷新图书列表
      getBookList()
    })
    
  }
  
})
// 目标4：编辑图书
// 4.1编辑弹框->显示和隐藏
const editModalDom = document.querySelector('.edit-modal')
const editModal = new bootstrap.Modal(editModalDom)
// 编辑元素->点击->弹框显示
document.querySelector('.list').addEventListener('click',e=>{
  // 判断点击的是否为编辑元素
  if(e.target.classList.contains('edit')){
    // 4.2获取当前编辑图书数据->回显到编辑表单中
    const theId = e.target.parentNode.dataset.id
    axios({
      url:`http://hmajax.itheima.net/api/books/${theId}`
    }).then(result => {
      // console.log(result)
      const bookObj = result.data.data
      // document.querySelector('.edit-form .bookname').value = bookObj.bookname
      // document.querySelector('.edit-form .author').value = bookObj.author
      // document.querySelector('.edit-form .publisher').value = bookObj.publisher
      // 数据对象‘属性’和标签‘类名’一致
      // 遍历数据对象，使用属性去获取对应标签，快速赋值
      const keys = Object.keys(bookObj)
      // console.log(keys)
      keys.forEach(key => {
        document.querySelector(`.edit-form .${key}`).value = bookObj[key]
    })
  })  // 显示弹框
    editModal.show()
  }
})
// 修改按钮->点击->隐藏弹框
document.querySelector('.edit-btn').addEventListener('click',()=>{
  // 4.3提交保存修改，并刷新列表
  const editForm = document.querySelector('.edit-form')
  const {id, bookname,author, publisher} = serialize(editForm,{hash:true,empty:true})
  // console.log(bookObj)
  // 保存正在编辑的图书id，隐藏起来，不让用户修改
  axios({
    url:`http://hmajax.itheima.net/api/books/${id}`,
    method:'put',
    data:{
      bookname,
      author,
      publisher,
      creator
    }
  }).then(()=> {
    // 修改成功后，重新获取并刷新列表
    getBookList()
  
    editModal.hide()
  })
})

